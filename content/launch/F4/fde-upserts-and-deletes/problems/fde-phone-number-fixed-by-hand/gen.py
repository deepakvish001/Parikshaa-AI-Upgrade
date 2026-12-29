import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIELDS = ["phone", "address", "name", "upi", "language", "area", "note", "email"]
print(t)
for _ in range(t):
    fields = rng.sample(FIELDS, rng.randint(1, 3 if n < 20 else 8))
    pool = {f: [f[0] + str(i) for i in range(1, 4)] + [None, "घर"] for f in fields}
    now = {f: rng.choice(pool[f]) for f in fields}
    start, days = dict(now), []
    for _ in range(rng.randint(1, n)):
        edits = {f: rng.choice(pool[f]) for f in fields if rng.random() < {"mix": 0.3, "quiet": 0.25, "agree": 0.3, "loud": 0.5}[kind]}
        for f in fields:
            if rng.random() < {"mix": 0.35, "quiet": 0.08, "agree": 0.3, "loud": 0.7}[kind]:
                now[f] = rng.choice(pool[f])
            if kind == "agree" and f in edits and rng.random() < 0.6:
                now[f] = edits[f]
        days.append({"edits": edits, "sent": dict(now)})
    print(json.dumps({"start": start, "days": days}))
