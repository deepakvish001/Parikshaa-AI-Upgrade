import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["food", "toys", "books", "soap", "lamp"]
big = kind == "large"
rows = []
while len(rows) < q - 1:
    x = rng.random()
    c = rng.choice("12" if kind != "holiday" else "1222")
    if x < 0.02:
        rows.append("new")
    elif x < (0.4 if kind == "rates" else 0.24):
        rows.append(f"rate {rng.choice(names)} {rng.choice([0, 1, 5, 12, 18, 28, rng.randint(0, 100)])}")
    elif x < 0.66:
        rows.append(f"add {c} {rng.choice(names)} {rng.randint(1, 10000 if big else 150)}")
    else:
        rows.append(rng.choice(["tax", "tax", "total"]) + " " + c)
rows.append("total " + rng.choice("12"))
print(q)
print("\n".join(rows))
