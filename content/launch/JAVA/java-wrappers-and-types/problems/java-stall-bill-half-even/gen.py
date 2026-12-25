import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "big":
        paise = rng.randint(10**13, 10**14 - 1)
        qty = rng.randint(10**29, 10**30 - 1)
        p = rng.randint(1, 1000000)
    elif kind == "tie":
        p = 2 * rng.choice([1, 1, 3, 5, 50, 500000])
        k = rng.randrange(1, 40, 2)
        paise = rng.randint(1, 30) * 2 + 1
        qty = k * (p // 2)
        if rng.randint(1, 3) == 1:
            p, qty, paise = 2, rng.randrange(1, 10**20, 2), rng.randrange(1, 10**6, 2)
    elif kind == "zero":
        paise = rng.choice([0, 1, 99, 100])
        qty = rng.choice([0, 1, 2])
        p = rng.randint(1, 5)
    else:
        paise = rng.randint(0, 20000)
        qty = rng.randint(0, 30)
        p = rng.randint(1, 12)
    print(f"{paise // 100}.{paise % 100:02d}", qty, p)
