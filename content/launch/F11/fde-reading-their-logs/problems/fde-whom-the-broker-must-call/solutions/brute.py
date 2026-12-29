import json


def desk(tries):
    lost = {}
    for a in tries:
        if a["client"] is None:
            continue
        saved = False
        for b in tries:
            if b["client"] == a["client"] and b["order"] == a["order"] and b["result"] == "ok":
                saved = True
                break
        if not saved:
            mine = lost.setdefault(a["client"], [])
            if a["order"] not in mine:
                mine.append(a["order"])
    out = []
    while lost:
        best = None
        for c in lost:
            if best is None or len(lost[c]) > len(lost[best]) or (len(lost[c]) == len(lost[best]) and c < best):
                best = c
        out.append({"client": best, "orders": sorted(lost.pop(best))})
    return out


for _ in range(int(input())):
    print(json.dumps(desk(json.loads(input())["tries"]), sort_keys=True))
