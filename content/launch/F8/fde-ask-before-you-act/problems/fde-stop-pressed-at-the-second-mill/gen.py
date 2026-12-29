import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Kisan Sugar", "Shree Dal", "Godavari Oil", "New Rice", "Amber Flour", "Hill Tea", "Coast Salt", "Red Chilli", "Star Soap", "Laxmi Poha", "Delta Rice", "Om Besan", "City Ghee", "Raj Masala", "Neem Works"]
ITEMS = ["sugar 80", "toor dal 20", "oil 40", "rice 100", "चावल 10"]
print(t)
for _ in range(t):
    takes = rng.choice([1, 2, 3, 7])
    mills, whole = [], 0
    for name in NAMES[: rng.randint(0 if rng.random() < 0.05 else 1, n)]:
        busy = [rng.choice([1, 4, 5, 6, 12, 40]) for _ in range(rng.choice([0, 0, 1, 2, 3, 4] if kind == "busy" else [0, 0, 0, 0, 1, 3]))]
        sends = [rng.choice(["lost", "late"]) for _ in range(rng.choice([1, 1, 2, 3, 4] if kind == "lost" else [0, 0, 0, 1, 2]))]
        if sends and rng.random() < 0.6:
            sends[-1] = "ok"
        lines = [rng.choice(ITEMS) for _ in range(rng.randint(0, 8 if n > 8 else 3))]
        mills.append({"name": name, "lines": lines, "busy": busy, "sends": sends})
        whole += sum(busy[:2]) + takes * (min(3, len(busy) + 1) + (len(lines) + 1 + len(sends) if len(busy) < 3 else 0))
    stop = None if rng.random() < 0.12 else rng.randint(0, min(5000, whole + 3))
    print(json.dumps({"stop": stop, "takes": takes, "mills": mills}))
