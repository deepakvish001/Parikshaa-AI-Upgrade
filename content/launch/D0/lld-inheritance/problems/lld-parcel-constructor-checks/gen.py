import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if kind == "bad":
        w = rng.choice([0, 1, 30, 31])
    elif kind == "large":
        w = rng.randint(0, 100) if rng.random() < 0.3 else rng.randint(1, 30)
    else:
        w = rng.choice([0, 31, rng.randint(1, 30), rng.randint(1, 30), rng.randint(1, 30)])
    if x < 0.1:
        rows.append("given")
    elif x < 0.3:
        rows.append(f"plain {w}")
    elif x < 0.55:
        rows.append(f"fragile {w} {rng.choice([0, 1, 2, 3, rng.randint(2, 100)])}")
    elif x < 0.8:
        rows.append(f"cold {w} {rng.choice([0, 1, 48, 49, rng.randint(1, 48)])}")
    else:
        rows.append(f"gift {w} {rng.choice([1, 2, 5])} {rng.choice([0, 1, 9, 10, 4])}")
rows.append("given")
print(q)
print("\n".join(rows))
