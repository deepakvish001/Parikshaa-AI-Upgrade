import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    c, s = rng.choice([(1, 2), (1, 4), (3, 4), (2, 3), (1, 10), (40, 900), (999999, 1000000)])
    if kind == "tie":
        c, s = rng.choice([(1, 2), (1, 3), (2, 3), (1, 4), (3, 4)])
    topics = ["arithmetic", "geometry", "algebra", "रेखागणित"][:rng.randint(1, 4)]
    chance = {x: rng.choice([0.05, 0.4, 0.6, 0.95]) for x in topics}
    qs = []
    for i in range(rng.randint(0 if n < 50 else n // 2, n)):
        x = rng.choice(topics)
        right = str(rng.randint(1, 9))
        wrong = [None, "", right + "0", "x = " + right]
        p = chance[x] if kind != "tie" else c / s
        qs.append({"id": "Q%d" % (i + 1), "topic": x, "right": right,
                   "cheap": right if rng.random() < p else rng.choice(wrong),
                   "strong": right if rng.random() < 0.85 else rng.choice(wrong)})
    print(json.dumps({"cheap_cost": c, "strong_cost": s, "trial": rng.choice([1, 2, 3, 5]) if n < 50 else rng.randint(1, 20), "questions": qs}))
