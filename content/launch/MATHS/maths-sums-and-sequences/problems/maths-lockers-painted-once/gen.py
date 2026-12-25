import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    top = 10**9
    if kind == "small":
        low, high = sorted((rng.randint(1, 60), rng.randint(1, 60)))
        a, b = rng.randint(1, 9), rng.randint(1, 9)
    elif kind == "share":
        low, high = sorted((rng.randint(1, 80), rng.randint(1, 80)))
        g = rng.randint(2, 5)
        a, b = g * rng.randint(1, 5), g * rng.randint(1, 5)
    elif kind == "same":
        low, high = sorted((rng.randint(1, 50), rng.randint(1, 50)))
        a = rng.randint(1, 8)
        b = a * rng.choice([1, 1, 2, 3])
    elif kind == "ends":
        a, b = rng.randint(2, 9), rng.randint(2, 9)
        low = a * rng.randint(1, 4)
        high = max(low, b * rng.randint(1, 12))
    elif kind == "big":
        low, high = sorted((rng.randint(1, top), rng.randint(1, top)))
        a, b = rng.randint(1, 1000), rng.randint(1, 1000)
    elif kind == "huge":
        low, high = rng.randint(1, 10), top - rng.randint(0, 10)
        a, b = rng.randint(10**8, top), rng.randint(10**8, top)
    elif kind == "dense":
        low, high = rng.randint(1, 3), top - rng.randint(0, 3)
        a, b = rng.choice([(1, 2), (1, 3), (2, 3), (1, 1000000007 % top)])
    else:
        low, high = 1, top - rng.randint(0, 50)
        a, b = rng.randint(1, 3), top - rng.randint(0, 50)
    print(low, high, a, b)
