import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TEXTS = ["the land is 4 acres", "the land is 5 acres", "possession in 1998", "rent unpaid", "no witness", "the well is shared", "किराया बाकी है"]
GROUPS, PEOPLE = ["@partners", "@land", "@tax"], ["leela", "nikhil", "omar"]
print(t)
for _ in range(t):
    groups = {g: rng.sample(PEOPLE, rng.randint(0, 2)) for g in GROUPS[: rng.randint(1, 3)]}
    top = 9 if n > 10 else 4

    def fresh():
        k = rng.randint(0 if rng.random() < 0.1 else 1, top)
        return {"readers": rng.sample(GROUPS + ["leela"], rng.randint(0, 2)), "parts": {str(i + 1): rng.choice(TEXTS) for i in range(k)}}

    files = {"F-%d" % i: fresh() for i in range(1, (n if n > 10 else rng.randint(0, n)) + 1)}
    if kind == "quotes":
        for f in files.values():
            f["readers"] = ["leela"] if rng.random() < 0.8 else f["readers"]
    state = json.loads(json.dumps(files))
    log = []

    def put(e):
        log.append(e)
        f = state.get(e.get("file"))
        if e["do"] == "add":
            state[e["file"]] = {"readers": list(e["readers"]), "parts": dict(e["parts"])}
        elif e["do"] == "delete":
            state.pop(e["file"], None)
        elif e["do"] == "edit" and f:
            f["parts"][e["part"]] = e["text"]
        elif e["do"] == "cut" and f:
            f["parts"].pop(e["part"], None)

    want = rng.randint(100, 180) if n > 10 else rng.randint(0, 8)
    while len(log) < want:
        ids = list(state) if state and rng.random() < 0.93 else ["F-%d" % rng.randint(1, n + 4)]
        f, x = rng.choice(ids), rng.random()
        parts = state.get(f, {"parts": {}})["parts"]
        p = rng.choice(sorted(parts)) if parts and rng.random() < 0.8 else str(rng.randint(1, top))
        if kind == "back" and x < 0.5 and f in state:
            keep = state[f]
            y = rng.random()
            if y < 0.5 and p in parts:
                old = parts[p]
                put({"do": "edit", "file": f, "part": p, "text": "draft"})
                put({"do": "edit", "file": f, "part": p, "text": old})
            elif y < 0.75:
                copy_of = {"readers": list(keep["readers"]), "parts": dict(keep["parts"])}
                put({"do": "delete", "file": f})
                put({"do": "add", "file": f, **copy_of})
            else:
                put({"do": "unshare", "file": f, "with": "@land"})
                put({"do": "share", "file": f, "with": "@land"})
        elif kind == "quotes" and x < 0.35 and parts and len(parts) < 9:
            one = [parts[q] for q in sorted(parts)]
            for i, text in enumerate([rng.choice(TEXTS)] + one):
                put({"do": "edit", "file": f, "part": str(i + 1), "text": text})
        elif x < 0.4:
            put({"do": "edit", "file": f, "part": p, "text": rng.choice(TEXTS)})
        elif x < 0.5:
            put({"do": "cut", "file": f, "part": p})
        elif x < 0.6:
            put({"do": "delete", "file": f})
        elif x < 0.7:
            put({"do": "add", "file": f if rng.random() < 0.3 else "F-%d" % rng.randint(1, n + 6), **fresh()})
        elif x < 0.85:
            put({"do": rng.choice(["share", "unshare"]), "file": f, "with": rng.choice(GROUPS + ["leela", "nikhil"])})
        else:
            put({"do": rng.choice(["join", "leave"]), "group": rng.choice(GROUPS), "who": rng.choice(["leela", "leela", "nikhil"])})
    mine = [[i, p] for i, f in files.items() for p in f["parts"] if any(r == "leela" or "leela" in groups.get(r, []) for r in f["readers"])]
    sources = rng.sample(mine, min(len(mine), rng.randint(0, 10 if n > 10 else 4)))
    print(json.dumps({"person": "leela", "then": {"groups": groups, "files": files}, "log": log[:200], "sources": sources}, ensure_ascii=False))
