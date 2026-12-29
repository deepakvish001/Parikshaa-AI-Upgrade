import json


def story(case, clock, night, stock):
    def store():
        last = {}
        for c in case["changes"]:
            if c["at"] <= clock[0]:
                last[c["lot"]] = c
        clock[0] += case["takes"]
        return last

    since, after, used, full = clock[0] // 1000, "", 0, True
    while full:
        if used == case["pages"]:
            yield
            used = 0
        night["lots"].append(after)
        now = store()
        here = sorted(lot for lot, c in now.items() if c["bags"] is not None and lot > after)[:case["limit"]]
        used, full = used + 1, len(here) == case["limit"]
        for lot in here:
            stock[lot] = now[lot]["bags"]
            after = lot
    while True:
        night["changes"].append(since)
        again = clock[0] // 1000
        for lot, c in store().items():
            if c["at"] // 1000 >= since:
                stock.pop(lot, None)
                if c["bags"] is not None:
                    stock[lot] = c["bags"]
        since = again
        yield


for _ in range(int(input())):
    case = json.loads(input())
    clock, night, stock, out = [0], {}, {}, []
    walk = story(case, clock, night, stock)
    for begin in case["nights"]:
        clock[0] = max(clock[0], begin)
        night["lots"], night["changes"] = [], []
        next(walk)
        out.append({"lots": night["lots"], "changes": night["changes"], "portal": dict(stock)})
    print(json.dumps(out, sort_keys=True))
