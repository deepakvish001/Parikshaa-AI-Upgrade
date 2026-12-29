import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["Airport", "Station Road", "Sadar", "Café Nilgiri", "Mall Road", "Kothrud"]
print(t)
for _ in range(t):
    pool = rng.sample(names, rng.randint(1, 3 if kind == "few" else 6))
    days = []
    for _ in range(rng.randint(0, n)):
        name = rng.choice(pool)
        if rng.random() < (0.5 if kind == "closed" else 0.12):
            bills = paise = 0
        elif kind == "paisa":
            bills = rng.randint(1, 9)
            paise = rng.randint(1, 60)
        elif name == "Airport":
            bills = rng.randint(1, 15)
            paise = bills * rng.randint(90000, 250000) + rng.randint(0, 99)
        else:
            bills = rng.randint(200, 5000)
            paise = min(1000000000, bills * rng.randint(9000, 26000) + rng.randint(0, 99))
        days.append({"branch": name, "bills": bills, "paise": paise})
    print(json.dumps({"days": days}))
