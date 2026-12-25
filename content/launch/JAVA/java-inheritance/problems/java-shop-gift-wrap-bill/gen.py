import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    price = rng.randint(1, 1000 if kind != "small" else 5)
    qty = {"tens": rng.choice([9, 10, 11, 20, 99, 100]), "small": rng.randint(1, 3), "max": 100}.get(kind, rng.randint(1, 100))
    if kind == "max":
        price = 1000
    k = 1 if kind == "plain" else 2 if kind in ("gift", "max") else rng.randint(1, 2)
    if k == 1:
        print(1, price, qty)
    else:
        print(2, price, qty, 100 if kind == "max" else 0 if kind == "zero" else rng.randint(0, 100))
