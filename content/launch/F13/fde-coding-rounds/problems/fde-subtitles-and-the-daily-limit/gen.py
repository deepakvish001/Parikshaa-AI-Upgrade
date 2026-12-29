import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Kaveri", "Mazhai", "Nila", "Café 9", "Last Bus", "Puyal", "Two Rivers", "Oru Naal", "Vaanam", "Salt"]
print(t)
for _ in range(t):
    days = rng.randint(1, 6) if n < 20 else rng.randint(20, 40)
    unit = 1 if n < 20 else rng.choice([100, 2500])
    limits = [rng.choice([0, 1, 2, 3, 4, 5, 8]) * unit for _ in range(days)]
    if kind == "flat":
        limits = [rng.randint(1, 5) * unit] * days
    films = []
    for i in range(rng.randint(0 if n < 20 else n, n)):
        ready = rng.randrange(days) if rng.random() < (0.8 if kind == "late" else 0.4) else 0
        due = rng.randint(ready, days - 1)
        if kind == "swap":
            due = days - 1 if i % 2 == 0 else rng.randint(ready, days - 1)
        size = max(1, sum(limits[ready:due + 1]))
        lines = rng.randint(1, max(1, size * rng.choice([1, 1, 2, 3]) // rng.choice([1, 2, 3, 4])))
        name = NAMES[i % 10] + ("" if i < 10 else " %d" % (i // 10 + 1))
        films.append({"name": name, "lines": min(lines, 1000000), "ready": ready, "due": due})
    print(json.dumps({"limits": limits, "films": films}))
