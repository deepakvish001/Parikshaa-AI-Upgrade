import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["annexure-1.pdf", "annexure-2.pdf", "notice.pdf", "deed.pdf", "court-rules.pdf", "bank.pdf", "किराया.pdf", "form-9.pdf"]
CLIENTS = ["sugar mill", "hotel", "Hotel", "school trust"]
print(t)
for _ in range(t):
    clients = CLIENTS[: 1 if kind == "one" else rng.randint(2, 4)]
    top = rng.choice([10, 100, 5000]) if n < 20 else 100000
    files = []
    for owner in clients + [None]:
        for name in rng.sample(NAMES, rng.randint(1, 8 if kind == "one" else 5)):
            w = rng.randint(1, max(1, top // rng.choice([1, 2, 3, 6])))
            files.append({"client": owner, "name": name, "words": w})
    rng.shuffle(files)
    questions, number = [], {}
    for _ in range(n if n > 20 else rng.randint(1, n)):
        c = rng.choice(clients)
        number[c] = number.get(c, 0) + 1
        own = [f["name"] for f in files if f["client"] in (c, None)]
        pool = sorted(set(own)) if rng.random() < 0.85 else NAMES
        names = rng.sample(pool, min(len(pool), rng.choice([1, 1, 2, 3])))
        if rng.random() < 0.1:
            names.append(names[0])
        questions.append({"client": c, "id": number[c], "files": names})
    limit = rng.randint(max(1, top // 3), top)
    if kind == "exact":
        q = rng.choice(questions)
        have = {(f["client"], f["name"]): f["words"] for f in files}
        limit = sum(have.get((q["client"], x), have.get((None, x), 1)) for x in set(q["files"]))
        limit = min(100000, max(1, limit - rng.choice([0, 0, 1])))
    print(json.dumps({"limit": limit, "files": files, "questions": questions}, ensure_ascii=False))
