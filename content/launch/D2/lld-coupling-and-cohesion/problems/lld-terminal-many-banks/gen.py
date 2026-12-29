import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["gate", "shop", "cafe"]
banks = ["slip", "slip", "north", "south"] if kind == "own" else ["north", "south", "slip"]
rows = []
for name in names:
    rows.append(f"open {name} {rng.choice(banks)} {rng.randint(1, 4)}")
while len(rows) < q - 3:
    x = rng.random()
    name = rng.choice(names)
    if x < 0.12:
        rows.append("north " + " ".join(str(rng.choice([91, 96, 0, 51, 54, 61, 5, 14, 90, 97, 1])) for _ in range(rng.randint(1, 5))))
    elif x < 0.24:
        rows.append("south " + " ".join(rng.choice(["wait", "wait", "done", "low", "old", "blocked"]) for _ in range(rng.randint(1, 5))))
    elif x < 0.3:
        rows.append(f"slip {rng.randint(0, 5)}")
    elif x < 0.34:
        rows.append(f"open {name} {rng.choice(banks)} {rng.randint(1, 5)}")
    elif x < 0.45:
        rows.append(f"use {name} {rng.choice(banks)}")
    elif x < 0.85:
        top = 100000 if kind == "large" else 900
        rows.append(f"pay {name} c{rng.randint(1, 6)} {rng.choice([rng.randint(1, top), rng.randint(495, 505)])}")
    else:
        rows.append(f"takings {name}")
rows += [f"takings {name}" for name in names]
print(len(rows))
print("\n".join(rows))
