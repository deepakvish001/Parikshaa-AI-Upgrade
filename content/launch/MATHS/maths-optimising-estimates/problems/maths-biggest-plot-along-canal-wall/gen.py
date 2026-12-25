import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        print(rng.randint(1, 60), rng.randint(1, 6), rng.randint(1, 4))
    elif kind == "uneven":
        print(rng.randint(200, 3000), rng.randint(5, 80), rng.randint(5, 80))
    elif kind == "poor":
        p, q = rng.randint(1, 9), rng.randint(1, 9)
        print(rng.randint(max(1, p + 2 * q - 2), p + 2 * q + 2), p, q)
    elif kind == "large":
        print(rng.randint(10**8, 6 * 10**9), rng.randint(1, 1000), rng.randint(1, 1000))
    elif kind == "cheap":
        print(6 * 10**9 - rng.randint(0, 5000), 1, rng.randint(1, 3))
    else:
        print(6 * 10**9 - rng.randint(0, 5000), rng.randint(900, 1000), rng.randint(900, 1000))
