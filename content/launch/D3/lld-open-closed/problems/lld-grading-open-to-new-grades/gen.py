import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["star", "grace", "pass", "gold", "retry"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.02 if kind == "long" else 0.12):
        rows.append("new")
    elif x < 0.25:
        rows.append(f"atleast {rng.choice(names)} {rng.choice([rng.randint(76, 100), rng.randint(0, 100)])}")
    elif x < 0.45:
        low = rng.randint(0, 95)
        rows.append(f"between {rng.choice(names)} {low} {min(100, low + rng.randint(0, 25))}")
    elif x < 0.92 or kind == "long":
        rows.append(f"grade {rng.randint(30, 80) if kind == 'middle' else rng.randint(0, 100)}")
    else:
        rows.append("names")
rows.append("names")
print(q)
print("\n".join(rows))
