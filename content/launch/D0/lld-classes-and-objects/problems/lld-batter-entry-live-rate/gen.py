import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena", "imran"][:2 if kind in ("fix", "long") else 4]
rows = [f"batter {n}" for n in names]
faced = {n: 0 for n in names}
while len(rows) < q:
    x = rng.random()
    n = rng.choice(names)
    if x < (0.75 if kind == "long" else 0.35):
        rows.append(f"ball {n} {rng.choice([0, 1, 1, 2, 3, 4, 4, 5, 6])}")
        faced[n] += 1
    elif x < (0.85 if kind == "long" else 0.62):
        k = rng.choice([0, faced[n] + 1]) if rng.random() < 0.25 else rng.randint(1, max(1, faced[n]))
        rows.append(f"fix {n} {k} {rng.choice([0, 1, 4, 5, 6])}")
        if len(rows) < q:
            rows.append(f"card {n}")
    elif x < 0.93:
        rows.append(f"card {n}")
    else:
        rows.append(f"faster {n} {rng.choice(names)}")
rows[-1] = f"card {names[0]}"
print(q)
print("\n".join(rows))
