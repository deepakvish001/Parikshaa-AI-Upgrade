import json

for _ in range(int(input())):
    case = json.loads(input())
    unique = []
    known = set()
    for f in case["findings"]:
        x = (f["school"], f["row"], f["column"], f["problem"])
        if x not in known:
            known.add(x)
            unique.append(x)
    how_many = {}
    for s, r, _, _ in unique:
        how_many[s, r] = how_many.get((s, r), 0) + 1
    table = []
    for column, problem in {x[2:] for x in unique}:
        mine = [x[:2] for x in unique if x[2:] == (column, problem)]
        table.append((-len(mine), -sum(how_many[c] == 1 for c in mine), column, problem, list(mine[0]), mine))
    table.sort(key=lambda x: x[:4])
    tail = [c for row in table[case["top"]:] for c in row[5]]
    print(json.dumps({
        "children": len(how_many),
        "causes": [{"children": -a, "only": -b, "column": c, "problem": p, "first": f} for a, b, c, p, f, _ in table[:case["top"]]],
        "others": {"causes": max(0, len(table) - case["top"]), "children": len(set(tail))},
    }, sort_keys=True))
