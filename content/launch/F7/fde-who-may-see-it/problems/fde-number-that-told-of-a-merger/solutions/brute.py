import json

for _ in range(int(input())):
    c = json.loads(input())
    me = [c["person"]["name"]] + c["person"]["groups"]
    firm = {f["id"]: [f["score"], f["readers"]] for f in c["files"]}
    pages, seen_to = [], None
    for turn in range(len(c["between"]) + 1):
        mine = sorted(i for i, (_, readers) in firm.items() if any(r in me for r in readers))
        mine.sort(key=lambda i: firm[i][0], reverse=True)
        rest = mine
        if seen_to is not None:
            last_id, last_score = seen_to
            rest = [i for i in mine if firm[i][0] < last_score or firm[i][0] == last_score and i > last_id]
        hits = [[i, firm[i][0]] for i in rest[:c["size"]]]
        seen_to = hits[-1] if len(rest) > len(hits) else None
        pages.append({"hits": hits, "count": min(len(mine), c["cap"]), "next": seen_to})
        if seen_to is None or turn == len(c["between"]):
            break
        for change in c["between"][turn]:
            if change["readers"] is None:
                firm.pop(change["id"], None)
            elif change["id"] in firm:
                firm[change["id"]][1] = change["readers"]
    print(json.dumps(pages, sort_keys=True))
