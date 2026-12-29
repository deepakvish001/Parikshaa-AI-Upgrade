import json


def plan(c):
    count = {d: len(c["archive"].get(str(d), [])) for d in range(c["first"], c["last"] + 1)}
    parts = [[list(count), ()]]
    seen = []
    while parts:
        after = []
        for days, path in parts:
            full = sum(count[d] for d in days) >= c["cap"]
            seen.append((path, days, full))
            if full and len(days) > 1:
                half = len(days) // 2
                after += [[days[:half], path + (0,)], [days[half:], path + (1,)]]
        parts = after
    seen.sort(key=lambda s: s[0])
    kept, noted = [], []
    for _, days, full in seen:
        if full and len(days) > 1:
            continue
        got = [v for d in days for v in c["archive"].get(str(d), [])]
        kept += got[: c["cap"]]
        noted += days if full else []
    return {"asked": [[s[1][0], s[1][-1]] for s in seen], "rows": len(kept), "sum": sum(kept), "sorted": True, "noted": noted}


for _ in range(int(input())):
    print(json.dumps(plan(json.loads(input())), sort_keys=True))
