import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "small":
        a, b = rng.randint(1, hi), rng.randint(1, hi)
        c = rng.randint(1, hi * hi)
    elif kind == "shared":
        g = rng.randint(2, 6)
        a, b = g * rng.randint(1, hi), g * rng.randint(1, hi)
        c = g * rng.randint(1, hi * 3) + rng.choice([0, 0, 1])
    elif kind == "made":
        a, b = rng.randint(1, hi), rng.randint(1, hi)
        c = a * rng.randint(0, 5) + b * rng.randint(0, 5) or a
    elif kind == "huge":
        a, b = rng.randint(hi // 2, hi), rng.randint(hi // 2, hi)
        c = a * rng.randint(0, 400) + b * rng.randint(0, 400) or a
    elif kind == "full":
        a, b = rng.randint(1, hi), rng.randint(1, hi)
        c = rng.randint(10**11, 10**12)
    else:
        a = rng.randint(hi - 1000, hi)
        b = a - rng.randint(1, 50)
        c = rng.randint(9 * 10**11, 10**12)
    print(a, b, c)
