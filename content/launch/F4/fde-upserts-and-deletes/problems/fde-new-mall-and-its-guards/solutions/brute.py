import json

LINKS = {"client": (), "site": ("client",), "worker": ("boss",), "shift": ("site", "worker")}

for _ in range(int(input())):
    c = json.loads(input())
    up = lambda row: [row[f] for f in LINKS[row["table"]] if row[f] is not None]
    there = {r["id"]: up(r) for r in c["rows"]}
    coming = {r["id"]: up(r) for r in c["save"]}

    def can_come(i, path):
        return i in there or (i in coming and i not in path and all(can_come(p, path | {i}) for p in coming[i]))

    held = [i for i in coming if not all(can_come(p, {i}) for p in coming[i])]
    after = {**there, **{i: ps for i, ps in coming.items() if i not in held}}
    going = {i for i in c["delete"] if i in after}
    down = {i: [x for x in after if i in after[x]] for i in after}

    def can_go(i, path):
        return i in going and i not in path and all(can_go(x, path | {i}) for x in down[i])

    stuck = [i for i in going if not can_go(i, frozenset())]
    rows = {i: ps for i, ps in after.items() if i not in going or i in stuck}
    print(json.dumps({"held": sorted(held + stuck), "rows": rows}, sort_keys=True))
