import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


_, n, q, kind = A
print(n)
for s in range(n):
    if kind == "zeros":
        print(*[0] * 5)
    else:
        print(*arr(5, 0, 9))
print(q)
tags = 3 if kind in ("few", "deep") else 20
for i in range(q):
    pick = rng.random()
    t = rng.randint(1, tags)
    if kind == "deep":
        if i < 3:
            print(1, i + 1, n, 5 - i)
        else:
            print(3, rng.randint(1, 3))
        continue
    if pick < 0.3 or (i < 3 and kind != "mix"):
        s = rng.randint(1, n)
        if kind == "end":
            s = rng.choice([1, n])
        b = 5 if kind == "end" and rng.random() < 0.6 else rng.randint(1, 5)
        print(1, t, s, b)
    elif pick < 0.55:
        print(2, t, rng.randint(0, 9))
    else:
        print(3, t)
