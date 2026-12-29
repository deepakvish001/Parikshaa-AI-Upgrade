import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["ravi", "desk", "hall", "lab"] if kind != "many" else [f"m{i}" for i in range(40)]
made, rows = [], []
while len(rows) < q:
    x = rng.random()
    if not made or x < (0.3 if kind == "swap" else 0.15):
        name = rng.choice(names)
        rows.append(f"{rng.choice(['simple', 'copy', 'office'])} {name}")
        if name not in made:
            made.append(name)
        continue
    name, page = rng.choice(made), f"p{rng.randint(1, 99)}"
    if x < 0.4:
        rows.append(f"can {name}")
    elif x < 0.55:
        rows.append(f"print {name} {page}")
    elif x < 0.82:
        rows.append(f"scan {name} {page}")
    else:
        rows.append(f"fax {name} {page} {rng.randint(100, 9999999)}")
rows[-1] = f"can {made[0]}"
print(q)
print("\n".join(rows))
