import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
ROLES = ["packer", "forklift driver", "loader", "stock clerk", "chargé de quai"]
print(t)
for _ in range(t):
    costs = {}
    for r in rng.sample(ROLES, rng.randint(1, 5 if n > 20 else 3)):
        if kind == "tie":
            costs[r] = {"missed": rng.choice([0, 100, 200]), "wasted": rng.choice([0, 100, 200]), "read": rng.choice([0, 100])}
        else:
            read = rng.choice([500, 1500, 4000])
            costs[r] = {"missed": read * rng.choice([2, 5, 10, 40]), "wasted": read * rng.choice([1, 2, 3, 8]), "read": read}
            if kind == "cheap":
                costs[r]["read"] = rng.choice([0, 1, 100])
    m = n if n > 50 else rng.randint(0, n)
    pool = rng.sample(range(101), min(101, rng.randint(2, 8))) + rng.choice([[], [0, 100]]) if n <= 50 or kind == "tie" else list(range(101))
    resumes = []
    for _ in range(m):
        s = rng.choice(pool)
        chance = s / 100 if rng.random() < 0.8 else 0.5
        resumes.append({"role": rng.choice(sorted(costs)), "score": s, "good": rng.random() < chance})
    room = rng.choice([0, 1, m // 4, m // 3, m // 2, m, 400])
    if kind == "cheap":
        room = rng.randint(0, max(1, m // 2))
    print(json.dumps({"resumes": resumes, "costs": costs, "room": min(400, room)}))
