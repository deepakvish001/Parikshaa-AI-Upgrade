import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, wide, kind = A[0], A[1], A[2], A[3], A[4]
HEADS = ["name", "class", "age", "phone", "father's name", "mother's name", "village", "\u0928\u093e\u092e", "Adm. No", "remarks "]
def blank():
    k = rng.randint(0, 4)
    return [rng.choice([None, "", " ", "  "] if kind != "plain" else [None]) for _ in range(k)]
print(t)
for _ in range(t):
    w = rng.randint(max(1, wide // 2), wide)
    heads = HEADS[:w] + [f"q{i}" for i in range(w - len(HEADS))]
    rng.shuffle(heads)
    if kind != "plain":
        for i in range(w):
            if rng.random() < 0.15 and w > 1 and i > 0:
                heads[i] = rng.choice([None, "", " "])
    named = [h for h in heads if h and h.strip()]
    rows = [blank() for _ in range(rng.choice([0, 0, 1, 3]))] + [heads]
    records = rng.randint(1, n)
    gap = {"plain": 0.0, "gaps": 0.6, "wide": 0.2}[kind]
    for r in range(records):
        while rng.random() < gap and len(rows) < 59 - records + r:
            rows.append(blank())
        cells = [rng.choice([None, "", "x", "7"]) for _ in range(rng.randint(1, w))]
        cells[rng.randrange(len(cells))] = rng.choice(["Asha", "0", " 6"])
        rows.append(cells)
    if rng.random() < gap and len(rows) < 60:
        rows.append(blank())
    faults = [[rng.randrange(records), rng.choice(named) if rng.random() < 0.8 else None] for _ in range(rng.randint(0, 40 if kind == "wide" else 6))]
    print(json.dumps({"rows": rows, "first_row": rng.choice([1, 1, 2, 4, 5, rng.randint(1, 5000)]), "first_col": rng.randint(1, 60) if kind == "wide" else rng.randint(1, 4), "faults": faults}))
