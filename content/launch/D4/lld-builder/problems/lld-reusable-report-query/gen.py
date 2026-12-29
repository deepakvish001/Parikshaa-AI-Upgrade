import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
cols = ["name", "marks", "city", "year", "roll"]
vals = ["pune", "surat", "2025", "2026", "8"]
reps = ["r1", "r2", "r3"]
rows = []
while len(rows) < q - 1:
    b, r, x = rng.choice("abc"), rng.choice(reps), rng.random()
    if x < 0.07:
        rows.append(f"table {b} {rng.choice(['exam', 'fees', 'library'])}")
    elif x < 0.2:
        rows.append(f"column {b} {rng.choice(cols)}")
    elif x < 0.28:
        rows.append(f"where {b} {rng.choice(cols)} {rng.choice(vals)}")
    elif x < 0.34:
        rows.append(f"order {b} {rng.choice(cols)}")
    elif x < 0.4:
        rows.append(f"limit {b} {rng.randint(1, 1000)}")
    elif x < 0.42:
        rows.append(f"top {b}")
    elif x < 0.6:
        rows.append(f"build {b} {r}")
    elif x < (0.78 if kind == "copies" else 0.66):
        rows.append(f"scribble {r}")
    elif x < (0.84 if kind == "copies" else 0.74):
        rows.append(f"edit {r} {b}")
    else:
        rows.append(f"show {r}")
rows.append("show r1")
print(q)
print("\n".join(rows))
