import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
HEADS = ["TR-20", "TR-40", "Oil", "Cooling water", "Seal", "Fitting", "Removing", "Test run", "Electric box", "Spare parts", "सुरक्षा"]
TEXTS = ["Fill to the red line.", "Turn the shaft by hand.", "Tighten the four screws crosswise.", "Wait until it is below 40 °C.", "Do not run it dry.", "Check for leaks."]
print(t)
for _ in range(t):
    lines, level = [], 0
    for i in range(rng.randint(0, n)):
        if rng.random() < (0.35 if kind == "dense" else 0.5):
            lines.append([0, rng.choice(TEXTS)])
            continue
        if kind == "tidy":
            level = rng.randint(1, min(6, level + 1))
        elif kind == "jump":
            level = rng.choice([1, 3, 3, 5, 2])
        elif kind == "deep":
            level = level + 1 if level < 6 and rng.random() < 0.8 else rng.randint(1, 6)
        elif kind == "climb":
            level = level - 1 if level > 1 else rng.randint(3, 6)
        else:
            level = rng.randint(1, 6)
        lines.append([level, rng.choice(HEADS)])
    print(json.dumps({"name": rng.choice(["Service TR series", "Workshop book", "Pump TR-20, rev C"]), "lines": lines}))
