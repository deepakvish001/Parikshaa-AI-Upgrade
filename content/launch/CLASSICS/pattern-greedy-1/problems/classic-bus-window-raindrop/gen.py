import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[3]
m, n = A[1], A[2]
if kind == "random":
    d = arr(n, 1, 12)
elif kind == "chain":
    d, w = [], m
    for _ in range(n):
        x = min(10**6, rng.randint(max(1, w // 2), w))
        d.append(x)
        w += x
    rng.shuffle(d)
elif kind == "broken":
    d, w = [], m
    for _ in range(n - 1):
        x = rng.randint(1, min(w, 8 if n > 100 else w))
        d.append(x)
        w += x
    d.append(min(10**6, w + 1))
    rng.shuffle(d)
elif kind == "exact":
    d, w = [], m
    for _ in range(n):
        d.append(min(w, 10**6))
        w += d[-1]
    rng.shuffle(d)
elif kind == "same":
    d = [rng.choice([m, m + 1])] * n
elif kind == "maxall":
    d = [10**6] * n
elif kind == "climb":
    d = [m] * (n // 2) + arr(n - n // 2, 500000, 10**6)
    rng.shuffle(d)
elif kind == "gap":
    d = [1] * (n - 2) + [10**6, 10**6]
    rng.shuffle(d)
print(m, n)
print(*d)
