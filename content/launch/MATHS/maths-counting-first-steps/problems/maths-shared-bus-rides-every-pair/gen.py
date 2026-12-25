import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "onebus":
    b = rng.randint(1, 100000)
    bus = rng.randint(1, b)
    print(n, b)
    for _ in range(n):
        print(1, bus)
else:
    if kind == "few":
        b = rng.randint(1, 3)
    elif kind == "small":
        b = rng.randint(1, 7)
    else:
        b = 100000 if kind == "spread" else 100
    print(n, b)
    left = 100000
    for i in range(n):
        top = min(b, left, 6 if n < 100 else 2)
        t = rng.randint(0, top) if top > 0 else 0
        left -= t
        print(t, *rng.sample(range(1, b + 1), t))
