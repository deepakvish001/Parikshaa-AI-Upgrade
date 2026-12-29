import json

for _ in range(int(input())):
    c = json.loads(input())
    packs, refused = [], []
    for client in sorted({q["client"] for q in c["questions"]}):
        shelf = [f for f in c["files"] if f["client"] is None] + [f for f in c["files"] if f["client"] == client]
        length = {}
        for f in shelf:
            length[f["name"]] = f["words"]
        groups = []
        for at, q in enumerate(c["questions"]):
            if q["client"] != client:
                continue
            if any(name not in length for name in q["files"]):
                refused.append((at, {"client": client, "id": q["id"], "why": "not found"}))
            elif sum(length[name] for name in set(q["files"])) > c["limit"]:
                refused.append((at, {"client": client, "id": q["id"], "why": "too long"}))
            elif groups and sum(length[x] for x in set(q["files"]).union(*(g["files"] for g in groups[-1][1]))) <= c["limit"]:
                groups[-1][1].append(q)
            else:
                groups.append((at, [q]))
        for at, qs in groups:
            names = sorted({x for q in qs for x in q["files"]})
            packs.append((at, {"client": client, "questions": [q["id"] for q in qs], "files": names, "words": sum(length[x] for x in names)}))
    packs.sort(key=lambda p: p[0])
    refused.sort(key=lambda p: p[0])
    print(json.dumps({"packs": [p for _, p in packs], "refused": [r for _, r in refused]}, sort_keys=True))
