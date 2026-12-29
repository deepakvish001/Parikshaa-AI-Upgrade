import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["roof", "kitchen", "garden", "well"][:2 if kind == "pour" else 4]
top = 100000 if kind == "large" else 60
rows = [f"tank {n} {rng.randint(1, top)}" for n in names]
while len(rows) < q:
    x = rng.random()
    n = rng.choice(names)
    if x < 0.04:
        rows.append(f"tank {n} {rng.randint(1, top)}")
    elif x < 0.32:
        rows.append(f"fill {n} {rng.randint(0, top)}")
    elif x < 0.5:
        rows.append(f"drain {n} {rng.randint(0, top)}")
    elif x < (0.85 if kind == "pour" else 0.7):
        rows.append(f"pour {n} {rng.choice([m for m in names if m != n])} {rng.randint(0, top)}")
    else:
        rows.append(f"{rng.choice(['level', 'space'])} {n}")
print(q)
print("\n".join(rows))
