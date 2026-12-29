import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "halves":
        rate, extra = rng.choice([3000, 9000, 15000]), rng.choice([0, 100])
    else:
        rate, extra = rng.choice([4500, 5500, 6250, 7000, rng.randint(1000, 50000)]), rng.choice([0, 10, 25, 33, 50])
    shifts = []
    for _ in range(rng.randint(0 if kind == "mix" else 1, n)):
        minutes = rng.choice([240, 480, 487, 451, rng.randint(1, 720)])
        if kind == "hours":
            minutes = 60 * rng.randint(1, 12)
        night = 0 if rng.random() < 0.5 else rng.randint(0, minutes)
        shifts.append({"minutes": minutes, "night": night})
    print(json.dumps({"rate": rate, "extra": extra, "fund": rng.choice([0, 10, 12, 5, 20]), "advance": rng.choice([0, 0, 500, 2000, rng.randint(0, 50000)]), "shifts": shifts}))
