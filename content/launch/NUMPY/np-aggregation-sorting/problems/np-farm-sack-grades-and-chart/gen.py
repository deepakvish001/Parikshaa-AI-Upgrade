import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = size if kind == "full" else rng.randint(1, size)
    if kind == "full":
        m, b, w, top = 20, 20, 50, 1000
    else:
        m, b, w, top = rng.randint(1, 4), rng.randint(1, 4), rng.randint(1, 4), 16
    limits = sorted(rng.sample(range(top + 1), m))
    if kind == "on":
        weights = [rng.choice(limits + [b * w]) for _ in range(n)]
    elif kind == "low":
        limits = sorted(rng.sample(range(500, 1001), m))
        weights = arr(n, 0, 20)
    else:
        weights = arr(n, 0, top + 4 if top < 1000 else 1000)
    print(n, m, w, b)
    print(*weights)
    print(*limits)
