import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        print(rng.randint(-20, 20), rng.randint(-20, 20))
    elif kind == "any":
        print(rng.randint(-10**9, 10**9), rng.randint(-10**9, 10**9))
    elif kind == "opposite":
        x = rng.randint(1, rng.choice([3, 1000, 10**9]))
        print(x, -x) if rng.random() < 0.5 else print(-x, x)
    elif kind == "negative":
        print(rng.randint(-10**9, -1), rng.randint(-10**9, -1))
    elif kind == "chain":
        k = rng.randint(1, 29)
        print((1 << k) - 1, rng.choice([1, 3, -1]))
    else:
        print(rng.choice([-10**9, 10**9]), rng.choice([-10**9, 10**9]))
