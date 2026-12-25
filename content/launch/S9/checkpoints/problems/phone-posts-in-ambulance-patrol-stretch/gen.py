import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        k = rng.randint(1, 6)
        l = rng.randint(-15, 15)
        r = l + rng.randint(0, 12)
        m = rng.randint(1, 8)
    elif kind == "point":
        k = rng.randint(1, 5)
        l = rng.randint(-12, 12)
        r = l
        m = rng.randint(1, 6)
    elif kind == "aligned":
        k = rng.randint(2, 6)
        l = rng.randint(-4, 4) * k
        r = l + rng.randint(0, 3) * k + rng.choice([0, 1, k - 1])
        m = rng.randint(1, 7)
    elif kind == "negative":
        k = rng.randint(2, 7)
        r = -rng.randint(1, 20)
        l = r - rng.randint(0, 10)
        m = rng.randint(1, 5)
    elif kind == "big":
        k = rng.randint(1, 10**9)
        l = rng.randint(-10**9, 10**9)
        r = rng.randint(l, 10**9)
        m = rng.randint(1, 10**9)
    else:
        k = rng.randint(10**9 - 1000, 10**9)
        l = rng.randint(-10**9, -10**9 + 1000)
        r = l + rng.randint(0, 1000)
        m = rng.randint(10**9 - 1000, 10**9)
    print(l, r, k, m)
