import json

for _ in range(int(input())):
    case = json.loads(input())
    limit, rest = case["limit"], case["rest"]
    flying, refused, waited = [], [], 0
    opened_at = None      # the second in which it last opened
    fresh = set()       # calls let out since then
    news = []           # results of fresh calls since then, True for a failure

    def settle(now):
        global opened_at, fresh, news
        while True:
            due = [f for f in flying if f[0] <= now]
            if not due:
                return
            end, call, status = min(due)
            flying.remove((end, call, status))
            if call not in fresh:
                continue
            news.append(status == 0 or status >= 500)
            tried = opened_at is not None and len(news) == 1
            tail = news[1:] if opened_at is not None else news
            if (tried and news[0]) or (len(tail) >= limit and all(tail[-limit:])):
                opened_at, fresh, news = end, set(), []

    for call, (at, takes, status) in enumerate(case["calls"]):
        settle(at)
        if opened_at is None or news:
            ok = True
        else:
            ok = at >= opened_at + rest and not fresh
        if ok:
            fresh.add(call)
            flying.append((at + takes, call, status))
            waited += takes
        else:
            refused.append(call)
    print(json.dumps({"refused": refused, "waited": waited}, sort_keys=True))
