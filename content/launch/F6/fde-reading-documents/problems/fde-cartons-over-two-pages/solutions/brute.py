import json


def kind(row):
    carton, goods, pieces = [c.lower() for c in row]
    if carton + goods + pieces == "" or carton == "carton":
        return "skip"
    if goods in ("carried forward", "brought forward", "total"):
        return "sum"
    return "goods" if pieces else "rest"


for _ in range(int(input())):
    pages = json.loads(input())["pages"]
    flat = [(no, kind(r), r) for no, page in enumerate(pages, 1) for r in page if kind(r) != "skip"]
    body = [(k, r) for _, k, r in flat if k != "sum"]
    rows = []
    for i, (k, r) in enumerate(body):
        if k == "rest":
            continue
        words = [r[1]]
        j = i + 1
        while j < len(body) and body[j][0] == "rest":
            words.append(body[j][1][1])
            j += 1
        j = i
        while body[j][0] == "rest" or body[j][1][0].lower() in ("", '"', "do"):
            j -= 1
        rows.append({"carton": body[j][1][0], "goods": " ".join(words), "pieces": int(r[2])})
    doubt = set()
    for i, (no, k, r) in enumerate(flat):
        if k == "sum":
            so_far = sum(int(x[2]) for _, kk, x in flat[:i] if kk == "goods")
            if r[2] == "" or int(r[2]) != so_far:
                doubt.add(no)
    print(json.dumps({"rows": rows, "doubt": sorted(doubt)}, sort_keys=True))
