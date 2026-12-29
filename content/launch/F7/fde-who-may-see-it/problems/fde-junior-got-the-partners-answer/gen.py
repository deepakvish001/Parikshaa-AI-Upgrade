import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GROUPS = ["@partners", "@juniors", "@tax", "@appeals"]
ASKS = ["what is the latest on the port case", "who signed the lease", "next date in the appeal", "बकाया किराया", "fees due"]
print(t)
for _ in range(t):
    people = {"nikhil": ["@juniors"], "leela": ["@partners", "@juniors"], "omar": ["@juniors"], "tara": ["@tax", "@appeals"], "guest": []}
    parts = []
    for i in range(1, n + 1):
        readers = rng.sample(GROUPS, rng.randint(1, 2))
        if rng.random() < 0.15:
            readers.append(rng.choice(list(people)))
        if kind == "ranks":
            readers = ["@partners"] if rng.random() < 0.5 else ["@juniors", "@partners"]
        parts.append({"id": "F-%d/%d" % ((i + 2) // 3, i), "rev": rng.randint(1, 4), "text": "page %d" % i, "readers": readers})
    ids = [p["id"] for p in parts]
    finds = {q: rng.sample(ids, min(n, rng.randint(0, 9 if n > 10 else 5))) for q in ASKS[: rng.randint(1, 5 if n > 10 else 2)]}
    steps = []
    for _ in range(rng.randint(30, 60) if n > 10 else rng.randint(1, 10)):
        x = rng.random()
        if x < (0.3 if kind == "edits" else 0.1):
            steps.append({"edit": rng.choice(ids)})
        elif x < (0.45 if kind == "edits" else 0.2):
            steps.append({"share": rng.choice(ids), "readers": rng.sample(GROUPS + ["omar"], rng.randint(0, 2))})
        else:
            steps.append({"who": rng.choice(list(people)[:3] if kind == "ranks" else list(people)), "ask": rng.choice(list(finds) if rng.random() < 0.95 else ASKS)})
    print(json.dumps({"k": rng.randint(1, 3 if n < 10 else 5), "people": people, "parts": parts, "finds": finds, "steps": steps}, ensure_ascii=False))
