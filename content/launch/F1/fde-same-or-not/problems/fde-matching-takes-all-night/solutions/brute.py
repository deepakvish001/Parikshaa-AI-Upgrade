import json

for _ in range(int(input())):
    case = json.loads(input())
    rows, cap = case["records"], case["cap"]
    tails = [r["phone"][-4:] if r["phone"] is not None else None for r in rows]
    heads = [r["name"][:3] + "/" + str(r["born"]) if r["born"] is not None else None for r in rows]
    many = {}
    for x in tails:
        many["t", x] = many.get(("t", x), 0) + 1
    for x in heads:
        many["h", x] = many.get(("h", x), 0) + 1
    asked, pairs = 0, []
    for i in range(len(rows)):
        for j in range(i):
            by_tail = tails[i] is not None and tails[i] == tails[j] and many["t", tails[i]] <= cap
            by_head = heads[i] is not None and heads[i] == heads[j] and many["h", heads[i]] <= cap
            if by_tail or by_head:
                asked += 1
                if rows[i]["person"] == rows[j]["person"]:
                    pairs.append(sorted([rows[i]["id"], rows[j]["id"]]))
    print(json.dumps({"asked": asked, "pairs": sorted(pairs)}))
