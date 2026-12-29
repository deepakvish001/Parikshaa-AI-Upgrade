import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    after = rng.choice([0, 100, 700, 1000, 1500])
    share = 100 if kind == "free" else rng.choice([0, 10, 25, 34, 50, 100, 100])
    qs = []
    for _ in range(rng.randint(1, n)):
        deadline = rng.choice([after + rng.choice([-1, 0, 1, 500, 800, 4000]), 9000])
        deadline = max(1, deadline)
        copies = []
        for i in range(2):
            base = 0 if i == 0 else after
            x = rng.random()
            if x < 0.35:
                ms = rng.choice([after - 1, after, after + 1, deadline - base - 1, deadline - base, deadline - base + 1])
            elif x < 0.6:
                ms = rng.choice([6000, 5000, 30000])
            else:
                ms = rng.randint(0, 1500)
            copies.append([max(0, min(30000, ms)), rng.random() > (0.6 if kind == "bad" else 0.25)])
        if rng.random() < 0.1:
            copies[1][0] = max(0, copies[0][0] - after)
        qs.append({"deadline": deadline, "writes": rng.random() < 0.2, "copies": copies})
    print(json.dumps({"after": after, "share": share, "questions": qs}))
