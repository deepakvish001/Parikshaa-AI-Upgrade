import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["Civil Lines", "Hazratganj", "Station Road", "Sadar", "Café Nilgiri", "Mall Road", "Kothrud", "Alambagh", "Lal Bagh", "Rajouri"]
print(t)
for _ in range(t):
    b = rng.randint(1, n)
    branches = [names[i] if i < 10 else "Branch %d" % i for i in range(b)]
    rng.shuffle(branches)
    reports = []
    for _ in range(rng.randint(0, 3 * b)):
        x = rng.random()
        if kind == "power" and x < 0.5 or x < 0.25:
            sold = 0
        elif kind == "empty" and x < 0.7 or x < 0.4:
            sold = None
        elif kind == "close":
            sold = rng.randint(0, 3)
        else:
            sold = rng.randint(1, 10000000 if kind == "big" else 90000)
        reports.append({"branch": rng.choice(branches), "sold": sold})
    print(json.dumps({"branches": branches, "reports": reports}))
