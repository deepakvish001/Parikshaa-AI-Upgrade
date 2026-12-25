import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    if kind == "random":
        n, m = rng.randint(1, hi), rng.randint(1, hi)
    elif kind == "shared":
        g = rng.randint(2, 6)
        n, m = g * rng.randint(1, max(1, hi // g)), g * rng.randint(1, max(1, hi // g))
    elif kind == "odd":
        g = rng.randint(1, max(1, hi // 9))
        n, m = g * rng.choice([1, 3, 5, 7, 9]), g * rng.choice([1, 3, 5, 7, 9])
    elif kind == "square":
        n = m = rng.randint(1, hi)
    else:
        n, m = rng.randint(hi - 10**6, hi), rng.randint(hi - 10**6, hi)
    print(n, m)
