import json

for _ in range(int(input())):
    c = json.loads(input())
    files, parts = c["files"], c["parts"]
    shelf = [f["id"] for f in files]
    word = {}
    for f in files:
        mine = [p for p in parts if p["file"] == f["id"]]
        if c["now"] - f["changed"] >= c["grace"]:
            if any(not any(p["part"] == i for p in mine) for i in range(1, (mine[0]["of"] if mine else 0) + 1)):
                word[f["id"]] = "torn"
            for p in mine:
                if p["rev"] != f["rev"] or any(r not in p["readers"] for r in f["readers"]):
                    word[f["id"]] = "old"
            if not mine:
                word[f["id"]] = "missing"
        if any(r not in f["readers"] for p in mine for r in p["readers"]):
            word[f["id"]] = "open"
    for p in parts:
        if p["file"] not in shelf:
            word[p["file"]] = "gone"
    urgent = sorted([i, w] for i, w in word.items() if w in ("gone", "open"))
    late = sorted([i, w] for i, w in word.items() if w not in ("gone", "open"))
    times = sorted(f["changed"] for f in files if [f["id"], word.get(f["id"])] in late)
    print(json.dumps({"urgent": urgent, "late": late, "since": times[0] if times else None}, sort_keys=True))
