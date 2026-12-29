import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
places = ["Munsiyari", "Chaukori", "Almora", "Binsar", "रानीखेत", "Kausani", "Mukteshwar"]
print(t)
for _ in range(t):
    m = rng.randint(0 if kind == "mix" else 1, n)
    towns = [rng.choice(places) for _ in range(m)]
    cuts = []
    if m:
        for _ in range(rng.randint(0 if kind == "mix" else 1, 15 if kind == "stormy" else 4)):
            when = "writing" if kind == "writing" or rng.random() < 0.5 else "thinking"
            c = {"night": rng.randint(max(1, m - 1), m) if kind == "late" else rng.randint(1, m), "when": when}
            if when == "writing":
                c["kept"] = rng.choice([0, 50, 99, rng.randint(0, 99)])
            cuts.append(c)
    print(json.dumps({"towns": towns, "cuts": cuts}, ensure_ascii=False))
