/* ============================================================
   一码安 · 静态原型 - 主脚本
   ============================================================ */

// 五码完整数据(用于首页右侧动态切换)
const CODE_DATA = {
    duty: {
        tag: '责任码',
        title: '责任码 · 履职清单',
        subtitle: '将人员、岗位、网格、风险点和履职任务绑定起来,让安全责任从制度文件转化为可执行、可打卡、可统计、可追溯的履职任务。',
        sixhua: ['全员化', '实体化', '网格化'],
        flow: ['岗位履职标准库', '人员岗位网格绑定', '履职任务下发', '手机端扫码履职', '图文上传留痕', '履职数据统计', '履职台账自动生成'],
        pcFeatures: [
            { title: '岗位履职标准库维护', desc: '维护不同岗位的安全履职标准、频次、证据要求。' },
            { title: '人员/岗位/网格绑定', desc: '将人员与岗位、部门、网格、风险点进行绑定。' },
            { title: '履职任务手动/自动下发', desc: '支持临时任务手动下发,也支持按标准自动生成周期任务。' },
            { title: '履职数据查询、统计', desc: '统计任务完成率、逾期任务、岗位履职情况和网格履职情况。' },
            { title: '履职台账自动生成', desc: '自动汇总履职记录、打卡说明、图片证据和完成状态。' }
        ],
        mobile: [
            { tag: '企业负责人', title: '主要负责人 Duty 页面', desc: '查看重大风险、重大隐患、安全投入、安委会会议、待审阅事项。' },
            { tag: '分管安全', title: '分管负责人 Duty 页面', desc: '查看制度落实、部门履职、隐患督办、复核事项。' },
            { tag: '部门负责人', title: '部门 Duty 页面', desc: '查看本部门人员履职、部门风险、隐患整改和培训情况。' },
            { tag: '岗位人员', title: '岗位人员 Duty 页面', desc: '查看今日任务、工作标准、现场打卡、图文上传。' }
        ],
        url: 'duty.html'
    },
    risk: {
        tag: '风险码',
        title: '风险码 · 风险辨识',
        subtitle: '将风险点、风险等级、主要危害、管控措施和检查标准绑定到现场二维码中,现场人员扫码即可查看风险信息和管控要求。',
        sixhua: ['专业化', '数字化'],
        flow: ['风险点建档', '风险分级标注', '录入主要危害', '录入管控措施', '生成点位二维码', '扫码查看风险', '风险数据统计'],
        pcFeatures: [
            { title: '风险点位建档、分级标注', desc: '为厂区、工区、车间各类风险点建立档案并分级标注。' },
            { title: '录入风险信息、管控措施', desc: '录入主要危害、事故后果、工程技术与管理措施。' },
            { title: '点位专属二维码生成', desc: '每个风险点位生成专属安全码,支持打印张贴。' },
            { title: '风险数据统计分析', desc: '按等级、类型、区域统计风险分布与异常情况。' },
            { title: '专业管控标准维护', desc: '维护行业标准、规范条文与管控要点知识库。' }
        ],
        mobile: [
            { tag: '扫码入口', title: '风险点信息卡', desc: '展示风险点名称、所属区域、风险等级标签。' },
            { tag: '风险说明', title: '主要危害与控制', desc: '展示主要危害描述、管控措施清单、检查标准。' },
            { tag: '现场操作', title: '状态核验与上报', desc: '提供风险状态核验按钮、发现隐患一键上报入口。' },
            { tag: '知识查阅', title: '专业管控知识', desc: '提供风险类型对应的处置流程与规范条文摘要。' }
        ],
        url: 'risk.html'
    },
    inspection: {
        tag: '巡查码',
        title: '巡查码 · 隐患排查整改',
        subtitle: '将巡查计划、巡查区域、隐患上报、整改派单、复查销号串联起来,实现隐患排查治理闭环。',
        sixhua: ['网格化', '数字化'],
        flow: ['巡查计划制定', '巡查区域设置', '现场巡查', '隐患图文上报', '整改任务派单', '整改结果提交', '复查销号', '进度统计'],
        pcFeatures: [
            { title: '巡查计划、巡查区域设置', desc: '按区域、网格、时间制定周期性巡查计划。' },
            { title: '隐患分类管理', desc: '按隐患类型、严重程度进行结构化分类管理。' },
            { title: '整改任务派单', desc: '系统自动或手动派发整改任务给责任人。' },
            { title: '隐患复查、线上销号审核', desc: '整改完成后提交线上复查,审核通过销号。' },
            { title: '隐患数据、整改进度统计', desc: '统计隐患数量、整改率、逾期率与重点区域分布。' }
        ],
        mobile: [],
        url: 'inspection.html'
    },
    training: {
        tag: '培训码',
        title: '培训码 · 培训考核',
        subtitle: '将培训课件、题库、学习计划、线上考试和培训档案统一管理,让安全培训从线下签到转变为可统计、可追踪、可考核的常态化学习。',
        sixhua: ['全员化', '专业化'],
        flow: ['课件题库维护', '发布培训计划', '划分参训人员', '扫码学习', '在线答题考试', '成绩统计', '培训档案归集'],
        pcFeatures: [
            { title: '培训课件、题库上传维护', desc: '上传安全培训课件、试题、考核标准等资源。' },
            { title: '发布培训计划、划分参训人员', desc: '按岗位、部门、级别发布培训计划与参训对象。' },
            { title: '线上组卷、设置考核标准', desc: '在线组卷,设置及格分、考试时长与补考次数。' },
            { title: '培训档案统一管理', desc: '为每位员工建立完整的培训档案,可随时调阅。' },
            { title: '参训率、合格率统计', desc: '实时统计参训率、合格率、补考人员名单。' }
        ],
        mobile: [],
        url: 'training.html'
    },
    emergency: {
        tag: '应急码',
        title: '应急码 · 应急预案与演练',
        subtitle: '将应急预案、处置卡、应急队伍、应急物资和演练记录绑定到扫码入口中,让现场人员在突发情况下快速查看处置流程和联系人。',
        sixhua: ['实体化', '全员化'],
        flow: ['应急预案建档', '处置方案分类', '应急队伍建档', '应急物资建档', '制定演练计划', '扫码查看处置', '演练资料归档', '台账生成'],
        pcFeatures: [
            { title: '应急预案、处置方案分类管理', desc: '按事故类型分类管理应急预案与现场处置方案。' },
            { title: '应急队伍、应急物资建档', desc: '为应急救援队伍、应急物资设备建立电子档案。' },
            { title: '制定应急演练计划', desc: '按周期制定应急演练计划,推送至相关人员。' },
            { title: '演练资料归档、台账生成', desc: '演练过程图片、视频、记录归档并生成台账。' }
        ],
        mobile: [],
        url: 'emergency.html'
    }
};

// 渲染右侧内容面板
function renderMainPanel(codeKey) {
    const data = CODE_DATA[codeKey];
    if (!data) return;
    const panel = document.getElementById('mainPanel');
    if (!panel) return;

    const sixhuaTags = data.sixhua.map(t => `<span class="six-tag">${t}</span>`).join('');
    const flowSteps = data.flow.map((s, i) =>
        `<div class="flow-step">${s}</div>${i < data.flow.length - 1 ? '<span class="flow-arrow">→</span>' : ''}`
    ).join('');
    const pcCards = data.pcFeatures.map((f, i) => `
        <div class="feature-card">
            <div class="feature-title"><span class="feature-num">${i + 1}</span>${f.title}</div>
            <div class="feature-desc">${f.desc}</div>
        </div>
    `).join('');
    const mobileSection = data.mobile.length ? `
        <div class="section">
            <div class="section-title">手机端扫码场景</div>
            <div class="mobile-grid">
                ${data.mobile.map(m => `
                    <div class="mobile-card">
                        <span class="mobile-card-tag">${m.tag}</span>
                        <div class="mobile-card-title">${m.title}</div>
                        <div class="mobile-card-content">${m.desc}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    panel.innerHTML = `
        <div class="main-panel-header">
            <div class="module-tag-line">
                <span class="module-tag">${data.tag}</span>
                ${sixhuaTags}
            </div>
            <div class="module-title">${data.title}</div>
            <div class="module-subtitle">${data.subtitle}</div>
        </div>
        <div class="main-panel-body">
            <div class="section">
                <div class="section-title">核心业务流程</div>
                <div class="flow">${flowSteps}</div>
            </div>
            <div class="section">
                <div class="section-title">电脑端功能</div>
                <div class="feature-grid">${pcCards}</div>
            </div>
            ${mobileSection}
        </div>
        <div class="cta-row">
            <a href="${data.url}" class="btn-detail">查看详情 →</a>
            <a href="${data.url}" class="btn-back">了解该模块如何运转</a>
        </div>
    `;
}

// 首页折叠菜单交互
function initCodeMenu() {
    const items = document.querySelectorAll('.code-item');
    if (!items.length) return;

    items.forEach(item => {
        const header = item.querySelector('.code-header');
        header.addEventListener('click', () => {
            const codeKey = item.dataset.code;
            const isActive = item.classList.contains('active');

            // 收起所有
            items.forEach(i => i.classList.remove('active'));

            // 如果不是已激活的,则展开当前
            if (!isActive) {
                item.classList.add('active');
                renderMainPanel(codeKey);
            } else {
                // 即使点击的是已激活项也保持展开(避免右侧空白)
                item.classList.add('active');
            }
        });
    });

    // 默认激活第一项
    if (items[0]) {
        items[0].classList.add('active');
        renderMainPanel(items[0].dataset.code);
    }
}

document.addEventListener('DOMContentLoaded', initCodeMenu);

/* ============================================================
   数据工作台 dashboard.html 图表初始化
   只在对应 canvas 存在时执行,不影响其他页面
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
    if (typeof Chart === 'undefined') return;

    // 全局默认字体配色
    Chart.defaults.font.family = '"PingFang SC", "Microsoft YaHei", sans-serif';
    Chart.defaults.color = '#5e6b7c';

    // 五码配色
    const FIVE_COLORS = ['#2563eb', '#f97316', '#ef4444', '#8b5cf6', '#14b8a6'];

    // ---------- 图表1: 五码业务任务量对比 (柱状图) ----------
    const barCanvas = document.getElementById('fiveCodeBarChart');
    if (barCanvas) {
        new Chart(barCanvas, {
            type: 'bar',
            data: {
                labels: ['责任码', '风险码', '巡查码', '培训码', '应急码'],
                datasets: [{
                    label: '本月任务数',
                    data: [42, 35, 58, 31, 20],
                    backgroundColor: FIVE_COLORS,
                    borderRadius: 6,
                    barThickness: 38,
                    maxBarThickness: 50
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0a2540',
                        padding: 10,
                        cornerRadius: 6,
                        callbacks: {
                            label: function(ctx) {
                                const labels = ['履职任务', '风险点', '隐患整改', '培训任务', '应急事项'];
                                return labels[ctx.dataIndex] + ': ' + ctx.parsed.y + ' 项';
                            }
                        }
                    }
                },
                scales: {
                    x: { grid: { display: false }, border: { display: false } },
                    y: {
                        beginAtZero: true,
                        grid: { color: '#eef2f7', drawBorder: false },
                        border: { display: false },
                        ticks: { stepSize: 10 }
                    }
                }
            }
        });
    }

    // ---------- 图表2: 六化建设覆盖度分布 (环形图) ----------
    const sixCanvas = document.getElementById('sixCoverageDonutChart');
    if (sixCanvas) {
        const sixData = [
            { name: '全员化', value: 94, color: '#2563eb' },
            { name: '实体化', value: 88, color: '#f97316' },
            { name: '网格化', value: 91, color: '#14b8a6' },
            { name: '专业化', value: 86, color: '#8b5cf6' },
            { name: '数字化', value: 96, color: '#0ea5e9' },
            { name: '手册化', value: 82, color: '#ef4444' }
        ];

        new Chart(sixCanvas, {
            type: 'doughnut',
            data: {
                labels: sixData.map(d => d.name),
                datasets: [{
                    data: sixData.map(d => d.value),
                    backgroundColor: sixData.map(d => d.color),
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '68%',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0a2540',
                        padding: 10,
                        cornerRadius: 6,
                        callbacks: {
                            label: ctx => ctx.label + ': ' + ctx.parsed + '%'
                        }
                    }
                }
            }
        });

        // 渲染右侧图例
        const legendBox = document.getElementById('sixCoverageLegend');
        if (legendBox) {
            legendBox.innerHTML = sixData.map(d => `
                <div class="donut-legend-item">
                    <span class="dot" style="background:${d.color}"></span>
                    <span class="name">${d.name}</span>
                    <span class="value">${d.value}%</span>
                </div>
            `).join('');
        }
    }

    // ---------- 图表3: 五码闭环完成趋势 (柱+折线组合图) ----------
    const trendCanvas = document.getElementById('closureTrendChart');
    if (trendCanvas) {
        new Chart(trendCanvas, {
            type: 'bar',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [
                    {
                        type: 'bar',
                        label: '闭环任务总数',
                        data: [80, 96, 112, 125, 138, 152],
                        backgroundColor: 'rgba(37, 99, 235, 0.8)',
                        borderRadius: 4,
                        barThickness: 26,
                        yAxisID: 'y'
                    },
                    {
                        type: 'line',
                        label: '闭环完成率',
                        data: [72, 76, 81, 84, 88, 91],
                        borderColor: '#f97316',
                        backgroundColor: '#f97316',
                        borderWidth: 2.5,
                        tension: 0.35,
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        pointBackgroundColor: '#fff',
                        pointBorderWidth: 2,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0a2540',
                        padding: 10,
                        cornerRadius: 6,
                        callbacks: {
                            label: function(ctx) {
                                const suffix = ctx.dataset.label.includes('率') ? '%' : ' 项';
                                return ctx.dataset.label + ': ' + ctx.parsed.y + suffix;
                            }
                        }
                    }
                },
                scales: {
                    x: { grid: { display: false }, border: { display: false } },
                    y: {
                        type: 'linear',
                        position: 'left',
                        beginAtZero: true,
                        grid: { color: '#eef2f7', drawBorder: false },
                        border: { display: false },
                        title: { display: true, text: '任务数', font: { size: 11 }, color: '#8a96a8' }
                    },
                    y1: {
                        type: 'linear',
                        position: 'right',
                        beginAtZero: true,
                        max: 100,
                        grid: { drawOnChartArea: false },
                        border: { display: false },
                        ticks: { callback: v => v + '%' },
                        title: { display: true, text: '完成率', font: { size: 11 }, color: '#8a96a8' }
                    }
                }
            }
        });
    }

    // ---------- 图表4: 重点待办事项分布 (环形图) ----------
    const todoCanvas = document.getElementById('todoDonutChart');
    if (todoCanvas) {
        const todoData = [
            { name: '履职待办', value: 6, color: '#2563eb' },
            { name: '风险核验', value: 4, color: '#f97316' },
            { name: '隐患整改', value: 5, color: '#ef4444' },
            { name: '培训补考', value: 1, color: '#8b5cf6' },
            { name: '应急演练', value: 1, color: '#14b8a6' }
        ];

        new Chart(todoCanvas, {
            type: 'doughnut',
            data: {
                labels: todoData.map(d => d.name),
                datasets: [{
                    data: todoData.map(d => d.value),
                    backgroundColor: todoData.map(d => d.color),
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '68%',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0a2540',
                        padding: 10,
                        cornerRadius: 6,
                        callbacks: {
                            label: ctx => ctx.label + ': ' + ctx.parsed + ' 项'
                        }
                    }
                }
            }
        });

        const legendBox = document.getElementById('todoLegend');
        if (legendBox) {
            legendBox.innerHTML = todoData.map(d => `
                <div class="donut-legend-item">
                    <span class="dot" style="background:${d.color}"></span>
                    <span class="name">${d.name}</span>
                    <span class="value">${d.value} 项</span>
                </div>
            `).join('');
        }
    }
});

/* ============================================================
   责任码 duty.html 二维码生成
   仅在存在 .duty-qr-box 容器时执行
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
    const qrTargets = [
        { id: 'qr-company-owner', url: 'mobile-duty.html?role=company_owner' },
        { id: 'qr-safety-vp',     url: 'mobile-duty.html?role=safety_vp'     }
    ];

    const hasAny = qrTargets.some(t => document.getElementById(t.id));
    if (!hasAny) return;

    qrTargets.forEach(item => {
        const el = document.getElementById(item.id);
        if (!el) return;
        // 已生成过则跳过
        if (el.dataset.qrRendered === '1') return;

        const fullUrl = new URL(item.url, window.location.href).href;

        if (typeof window.QRCode === 'function') {
            new window.QRCode(el, {
                text: fullUrl,
                width: 108,
                height: 108,
                colorDark: '#0f4c81',
                colorLight: '#ffffff',
                correctLevel: window.QRCode.CorrectLevel
                    ? window.QRCode.CorrectLevel.M
                    : 0
            });
            el.dataset.qrRendered = '1';
        } else {
            el.innerHTML = '<span class="qr-fallback">二维码库未加载<br>请点击按钮打开页面</span>';
        }
    });
});

/* ============================================================
   手机端 Duty 页面 mobile-duty.html 渲染
   仅在 body.mobile-duty-page 上执行
   读取 URL ?role= 参数,从 window.DUTY_ROLE_DATA 取数据渲染
   ============================================================ */
(function initMobileDutyPage () {

    function escapeHtml (s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function render () {
        if (!document.body.classList.contains('mobile-duty-page')) return;
        if (!window.DUTY_ROLE_DATA) {
            console.warn('[mobile-duty] DUTY_ROLE_DATA 未加载');
            return;
        }

        const params = new URLSearchParams(window.location.search);
        let role = params.get('role');
        if (!role || !window.DUTY_ROLE_DATA[role]) role = 'company_owner';
        const data = window.DUTY_ROLE_DATA[role];

        // -- 顶部标题区
        const lvl = document.getElementById('mobileRoleLevel');
        if (lvl) lvl.textContent = data.level;
        document.title = data.pageTitle + ' · 一码安';

        // -- 身份卡片
        const idCard = document.getElementById('identityCard');
        if (idCard) {
            idCard.innerHTML = `
                <div class="mobile-identity-level">${escapeHtml(data.level)}</div>
                <h2 class="mobile-identity-name">${escapeHtml(data.roleName)}</h2>
                <div class="mobile-identity-position">${escapeHtml(data.dutyPosition)}</div>
                <p class="mobile-identity-desc">${escapeHtml(data.description)}</p>
                <div class="mobile-role-tags">
                    ${data.tags.map(t => `<span class="mobile-role-tag">${escapeHtml(t)}</span>`).join('')}
                </div>
            `;
        }

        // -- 统计卡片(2x2)
        const stats = document.getElementById('dutyStats');
        if (stats) {
            const s = data.stats || {};
            stats.innerHTML = `
                <div class="mobile-stat-card mobile-stat-card--blue">
                    <div class="mobile-stat-value">${s.todayTodo || 0}</div>
                    <div class="mobile-stat-label">今日待办</div>
                </div>
                <div class="mobile-stat-card mobile-stat-card--green">
                    <div class="mobile-stat-value">${s.monthRate || '0%'}</div>
                    <div class="mobile-stat-label">本月履职完成率</div>
                </div>
                <div class="mobile-stat-card mobile-stat-card--orange">
                    <div class="mobile-stat-value">${s.pendingReview || 0}</div>
                    <div class="mobile-stat-label">${escapeHtml(s.pendingLabel || '待审阅事项')}</div>
                </div>
                <div class="mobile-stat-card mobile-stat-card--red">
                    <div class="mobile-stat-value">${s.overdue || 0}</div>
                    <div class="mobile-stat-label">逾期事项</div>
                </div>
            `;
        }

        // -- 今日任务提醒
        const taskList = document.getElementById('todayTaskList');
        const taskCount = document.getElementById('todayTaskCount');
        if (taskList) {
            const tasks = data.todayTasks || [];
            if (taskCount) taskCount.textContent = tasks.length + ' 项';
            taskList.innerHTML = tasks.map(t => `
                <div class="mobile-task-card">
                    <div class="mobile-task-head">
                        <span class="mobile-task-category">${escapeHtml(t.category)}</span>
                        <span class="mobile-task-priority priority-${escapeHtml(t.priority)}">${escapeHtml(t.priorityLabel)}</span>
                    </div>
                    <div class="mobile-task-title">${escapeHtml(t.title)}</div>
                    <div class="mobile-task-meta">
                        <span class="mobile-task-deadline">${escapeHtml(t.deadline)}</span>
                        <span class="mobile-task-source">${escapeHtml(t.source)}</span>
                    </div>
                    <button class="mobile-task-action" type="button">${escapeHtml(t.action)} →</button>
                </div>
            `).join('');
        }

        // -- 责任类别 Tab + 内容
        const tabs = document.getElementById('dutyTabs');
        const catContent = document.getElementById('dutyCategoryContent');
        const categories = data.categories || [];

        function renderCategory (idx) {
            if (!catContent) return;
            const cat = categories[idx];
            if (!cat) { catContent.innerHTML = ''; return; }
            catContent.innerHTML = `
                <div class="mobile-category-head">
                    <div class="mobile-category-name">${escapeHtml(cat.name)}</div>
                    <div class="mobile-category-summary">${escapeHtml(cat.summary)}</div>
                </div>
                <div class="mobile-duty-items">
                    ${cat.items.map((it, i) => `
                        <div class="mobile-duty-item">
                            <div class="mobile-duty-item-head">
                                <span class="mobile-duty-item-num">${i + 1}</span>
                                <div class="mobile-duty-item-title">${escapeHtml(it.title)}</div>
                            </div>
                            <div class="mobile-duty-item-content">${escapeHtml(it.content)}</div>
                            <div class="mobile-duty-item-evidence">
                                <span class="evidence-label">建议证据</span>
                                <span class="evidence-text">${escapeHtml(it.evidence)}</span>
                            </div>
                            <div class="mobile-duty-actions">
                                ${(it.actions || []).map((a, ai) => `
                                    <button class="mobile-duty-action-btn ${ai === 0 ? 'is-primary' : ''}" type="button">${escapeHtml(a)}</button>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        if (tabs && categories.length) {
            tabs.innerHTML = categories.map((c, i) =>
                `<button type="button" class="mobile-duty-tab${i === 0 ? ' active' : ''}" data-tab="${i}">${escapeHtml(c.name)}</button>`
            ).join('');
            tabs.addEventListener('click', function (e) {
                const btn = e.target.closest('.mobile-duty-tab');
                if (!btn) return;
                const idx = Number(btn.dataset.tab) || 0;
                tabs.querySelectorAll('.mobile-duty-tab').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderCategory(idx);
            });
            renderCategory(0);
        }

        // -- 历史履职记录
        const history = document.getElementById('dutyHistory');
        if (history) {
            const items = data.history || [];
            history.innerHTML = items.length ? items.map(h => {
                // 支持两种数据格式:字符串 或 {date, text}
                if (typeof h === 'string') {
                    const m = h.match(/^(\d{4}-\d{2}-\d{2})\s*(.+)$/);
                    return m
                        ? `<div class="mobile-history-item"><span class="mobile-history-date">${m[1]}</span><span class="mobile-history-text">${escapeHtml(m[2])}</span></div>`
                        : `<div class="mobile-history-item"><span class="mobile-history-text">${escapeHtml(h)}</span></div>`;
                }
                return `
                    <div class="mobile-history-item">
                        <span class="mobile-history-date">${escapeHtml(h.date)}</span>
                        <span class="mobile-history-text">${escapeHtml(h.text)}</span>
                    </div>
                `;
            }).join('') : '<div class="mobile-history-empty">暂无历史记录</div>';
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }
})();
