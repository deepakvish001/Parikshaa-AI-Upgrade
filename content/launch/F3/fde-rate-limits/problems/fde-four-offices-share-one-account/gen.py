import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, m, kind = A[0], A[1], A[2], A[3]
NAMES = ["Flood", "Health", "Schools", "Election", "Roads", "Water", "Power", "Dam", "Police", "Ration"]
print(t)
for _ in range(t):
    big = kind == "wide"
    k = rng.randint(1, 6 if not big else 20)
    names = (NAMES + ["Block %d" % i for i in range(1, 11)])[:max(k, 10)]
    rng.shuffle(names)
    names = names[:k]
    limit = rng.randint(1, 30) if not big else rng.randint(1000, 1000000)
    offices = []
    for name in names:
        most = rng.choice([limit, limit, 1000000, max(1, limit // 3), max(1, limit // k), rng.randint(1, limit)])
        offices.append({"name": name, "most": 1000000 if kind == "left" else most})
    minutes = []
    for i in range(rng.randint(1, m)):
        new = {}
        for name in names:
            r = rng.random()
            if r < (0.7 if kind == "left" and i > 0 else 0.35):
                continue
            new[name] = rng.choice([0, 1, 2, rng.randint(0, max(1, limit // k)), rng.randint(0, limit), rng.randint(0, limit * (6 if kind == "left" else 2))])
            new[name] = min(new[name], 1000000)
        minutes.append(new)
    print(json.dumps({"limit": limit, "offices": offices, "minutes": minutes}))
