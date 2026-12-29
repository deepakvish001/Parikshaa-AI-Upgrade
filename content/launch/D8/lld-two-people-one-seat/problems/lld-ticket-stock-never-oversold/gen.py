import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
shows = ["matinee", "evening", "late"]
rows, crowds = [], 0
rows.append(f"add {rng.choice(shows)} {rng.randint(1, 60)}")
while len(rows) < q - 1:
    x = rng.random()
    s = rng.choice(shows)
    if x < (0.3 if kind == "crowd" else 0.05) and crowds < 10:
        crowds += 1
        rows.append(f"add {s} {rng.randint(1, 1000 if kind == 'large' else 60)}")
        if len(rows) < q - 1:
            rows.append(f"crowd {s} {rng.randint(2, 6)} {rng.randint(1, 50 if kind == 'large' else 6)} {rng.randint(1, 4)}")
    elif x < 0.45:
        rows.append(f"add {s} {rng.randint(1, 60 if kind == 'large' else 12)}")
    elif x < 0.8:
        rows.append(f"sell {s} {rng.randint(1, 10)}")
    elif x < 0.92:
        rows.append(f"left {s}")
    else:
        rows.append("taken")
rows.append("taken")
print(q)
print("\n".join(rows))
