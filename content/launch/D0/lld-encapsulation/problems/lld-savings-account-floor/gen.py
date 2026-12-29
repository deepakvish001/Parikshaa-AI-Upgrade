import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 1000000 if kind == "large" else 100
low = -1000000 if kind == "large" else -4
names = ["asha", "ravi", "meena", "joy"][: 2 if kind == "two" else 4]
rows = []
for n in names:
    f = rng.randint(0, top // 2)
    rows.append(f"open {n} {rng.randint(f, top)} {f}")
while len(rows) < q - 1:
    x, n = rng.random(), rng.choice(names)
    if x < 0.04:
        f = rng.randint(0, top // 2)
        rows.append(f"open {n} {rng.randint(f, top)} {f}")
    elif x < 0.2:
        rows.append(f"deposit {n} {rng.randint(low, top // 2)}")
    elif x < 0.45:
        rows.append(f"withdraw {n} {rng.randint(low, top // 2)}")
    elif x < 0.65:
        rows.append(f"floor {n} {rng.randint(low, top)}")
    else:
        rows.append(f"{rng.choice(['balance', 'available'])} {n}")
rows.append(f"available {names[0]}")
print(q)
print("\n".join(rows))
