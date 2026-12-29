import json


def table(changes, now):
    last = {}
    for c in changes:
        if c["at"] <= now:
            last[c["lot"]] = (c["at"] // 1000, c["lot"], c["bags"])
    return sorted(last.values())


for _ in range(int(input())):
    case = json.loads(input())
    now, reached, stock, runs = 0, (0, ""), {}, []
    for begin in case["runs"]:
        now = max(now, begin)
        start, sent, more = now // 1000, [], True
        while more:
            left = [r for r in table(case["changes"], now) if r[:2] > reached and r[0] < start]
            now += case["takes"]
            sent += left[:case["limit"]]
            if left:
                reached = sent[-1][:2]
            more = len(left) >= case["limit"]
        stock.update({lot: bags for _, lot, bags in sent})
        runs.append(sent)
    print(json.dumps({"runs": runs, "portal": stock}, sort_keys=True))
