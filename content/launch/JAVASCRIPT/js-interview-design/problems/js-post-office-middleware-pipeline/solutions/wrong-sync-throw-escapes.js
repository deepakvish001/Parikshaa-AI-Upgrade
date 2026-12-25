const tokens = require("fs").readFileSync(0, "utf8").split("\n");

function compose(middlewares) {
    return function run(ctx) {
        function dispatch(i) {
            if (i === middlewares.length) return Promise.resolve(ctx.value);
            let called = false;
            const next = () => {
                if (called) return Promise.reject(new Error("next called twice"));
                called = true;
                return dispatch(i + 1);
            };
            const r = middlewares[i](ctx, next);
            return r && typeof r.then === "function" ? r : Promise.resolve(r);
        }
        return new Promise((resolve) => resolve(dispatch(0)));
    };
}

function counter(kind, v, i) {
    if (kind === "log")
        return async (ctx, next) => {
            ctx.log.push(v + ">");
            const r = await next();
            ctx.log.push(v + "<");
            return r;
        };
    if (kind === "add")
        return (ctx, next) => {
            ctx.value += v;
            return next();
        };
    if (kind === "mul") return async (ctx, next) => ((await next()) * v) % 1000003;
    if (kind === "stop")
        return (ctx) => {
            ctx.log.push(v + "!");
            return ctx.value;
        };
    if (kind === "gate")
        return (ctx, next) => {
            if (ctx.value >= v) return next();
            ctx.log.push("shut");
            return ctx.value;
        };
    if (kind === "wait")
        return async (ctx, next) => {
            await null;
            ctx.log.push(String(v));
            return next();
        };
    if (kind === "boom")
        return (ctx, next) => {
            if (ctx.value % v === 0) throw new Error("boom" + i);
            return next();
        };
    if (kind === "safe")
        return (ctx, next) =>
            next().catch((e) => {
                ctx.log.push("caught:" + e.message);
                return 0;
            });
    return async (ctx, next) => {
        const r = await next();
        try {
            await next();
            ctx.log.push("again");
        } catch (e) {
            ctx.log.push("refused");
        }
        return r;
    };
}

const [m, p] = tokens[0].split(" ").map(Number);
const list = [];
for (let i = 0; i < m; i++) {
    const [kind, v] = tokens[1 + i].trim().split(" ");
    list.push(counter(kind, Number(v), i));
}
const starts = tokens[1 + m].trim().split(" ").map(Number);
const run = compose(list);
const parcels = starts.map((value) => {
    const ctx = { value, log: [] };
    return run(ctx).then(
        (r) => [...ctx.log, "=>", r].join(" "),
        (e) => [...ctx.log, "=>", "error:" + e.message].join(" "),
    );
});
Promise.all(parcels).then((out) => console.log(out.join("\n")));
