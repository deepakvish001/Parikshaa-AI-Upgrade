import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, w, kind = A[1], A[2], A[3]
fee, rate, load = [], [], []
for i in range(n):
    if kind == "small":
        f, r, x = rng.randint(0, 20), rng.randint(0, 9), rng.randint(1, 9)
    elif kind == "ties":
        f, r, x = 3, rng.choice([1, 2]), rng.choice([2, 5])
    elif kind == "loads":
        f, r, x = rng.randint(0, 30), rng.randint(0, 6), rng.choice([1, 100])
    elif kind == "big":
        f, r, x = rng.randint(10**9 - 1000, 10**9), rng.randint(10**5 - 100, 10**5), rng.randint(10**5 - 100, 10**5)
    elif kind == "long":
        f, r, x = rng.randint(10**8, 10**9), rng.randint(0, 10**5), rng.randint(1, 10**5)
        if i % 997 == 0:
            f, r = rng.randint(0, 1000), rng.randint(0, 3)
    elif kind == "expire":
        f, r, x = rng.randint(0, 100), rng.randint(5 * 10**4, 10**5), rng.randint(1, 10**5)
        if i % max(1, w - 1) == 0 or i < 3:
            f, r = 0, rng.randint(0, 100)
    elif kind == "lines":
        r = rng.randint(0, 10**5)
        f, x = (10**5 - r) * (10**5 - r) // 20 + rng.randint(0, 5), rng.randint(1, 10**5)
    else:
        f, r, x = rng.randint(0, 10**9), rng.randint(0, 10**5), rng.randint(1, 10**5)
    fee.append(f)
    rate.append(r)
    load.append(x)
print(n, w)
print(*fee)
print(*rate)
print(*load)
