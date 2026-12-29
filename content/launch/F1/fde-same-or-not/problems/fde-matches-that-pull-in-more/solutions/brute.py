import json


def reach(start, near):
    found, todo = {start}, [start]
    while todo:
        for other in near[todo.pop()]:
            if other not in found:
                found.add(other)
                todo.append(other)
    return found


for _ in range(int(input())):
    case = json.loads(input())
    born = {c["id"]: c["born"] for c in case["cards"]}
    near = {i: [] for i in born}
    refused = []
    for score in range(100, 0, -1):
        for a, b, s in case["matches"]:
            if s != score:
                continue
            one = reach(a, near)
            if b in one:
                continue
            both = one | reach(b, near)
            years = {born[i] for i in both if born[i] is not None}
            if len(years) > 1 or any(x in both and y in both for x, y in case["apart"]):
                refused.append([a, b])
            else:
                near[a].append(b)
                near[b].append(a)
    groups = []
    for i in sorted(born):
        g = sorted(reach(i, near))
        if g[0] == i:
            groups.append(g)
    print(json.dumps({"groups": groups, "refused": refused}))
