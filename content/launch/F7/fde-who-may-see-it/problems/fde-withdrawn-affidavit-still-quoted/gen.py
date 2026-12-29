import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["rent", "deed", "affidavit", "bail", "stay", "notice", "witness", "nagpur", "cheque", "signed", "page", "एक", "will", "land"]
print(t)
for _ in range(t):
    few = [" ".join(rng.choice(WORDS) for _ in range(rng.randint(1, 3 if kind == "shared" else 8))) for _ in range(4)]

    def file(i):
        parts = []
        for _ in range(rng.randint(1, 8 if kind == "full" else 4)):
            if rng.random() < {"shared": 0.8, "alone": 0.0}.get(kind, 0.4):
                parts.append(rng.choice(few))
            else:
                parts.append(" ".join(rng.choice(WORDS) for _ in range(rng.randint(1, 8))))
        return {"id": "F-%d" % i, "parts": parts}

    count = n if kind == "full" else rng.randint(0, n)
    files = [file(i) for i in range(1, count + 1)]
    there = [f["id"] for f in files]
    steps, fresh = [], count
    for _ in range(rng.randint(1, 40 if kind == "full" else 10)):
        x = rng.random()
        if x < 0.45:
            steps.append({"find": rng.choice(WORDS)})
        elif x < 0.9:
            i = rng.choice(there) if there and rng.random() < 0.85 else "F-%d" % rng.randint(1, 40)
            if i in there:
                there.remove(i)
            steps.append({"delete": i})
        else:
            fresh += 1
            steps.append({"add": file(100 + fresh)})
            there.append("F-%d" % (100 + fresh))
    print(json.dumps({"files": files, "steps": steps}, ensure_ascii=False))
