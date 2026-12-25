import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, t = A[1], A[2]
print(t)
for i in range(t):
    if kind == "small":
        n, c = rng.randint(1, 6), rng.randint(1, 4)
    elif kind == "tight":
        n = rng.randint(2, 6)
        c = max(1, n // 2 + rng.randint(-1, 1))
    elif kind == "big":
        n, c = rng.randint(1, 10**9), rng.randint(1, 10**9)
    elif kind == "onekit":
        n, c = rng.randint(10**9 - 10**5, 10**9), rng.randint(1, 3)
    elif kind == "oddfull":
        n = 2 * rng.randint(1, 5 * 10**8 - 1) + 1
        c = rng.choice([n // 2, n // 2 + 1, 10**9])
    else:
        n = rng.randint(2, 100000)
        c = max(1, n // 2 + rng.randint(-2, 2))
    print(n, c)
