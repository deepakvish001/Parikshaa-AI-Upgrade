import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    t = {"gift": 2, "post": 3, "max": 3, "edge": 3}.get(kind, rng.randint(0, 3))
    goods = rng.randint(1, 10000 if kind != "small" else 30)
    grams = rng.randint(1, 10000 if kind != "small" else 600)
    card, km = rng.randint(0, 100), rng.randint(0, 100)
    if kind == "edge":
        grams = rng.choice([249, 250, 251, 299, 300, 750, 751, 1])
        km = rng.randint(1, 100)
    elif kind == "max":
        goods, grams, card, km = 10000, 10000, 100, 100
    row = [t, goods, grams]
    if t >= 2:
        row.append(card)
    if t == 3:
        row.append(km)
    print(*row)
