import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


T, n, kind = A[1], A[2], A[3]
reqs = []
for i in range(n):
    if kind == "random":
        x, y = sorted(arr(2, 1, T))
    elif kind == "short":
        x = rng.randint(1, T)
        y = min(T, x + rng.randint(0, 2))
    elif kind == "points":
        x = y = rng.randint(1, T)
    elif kind == "same":
        x, y = 1, (T + 1) // 2
    elif kind == "full":
        x, y = 1, T
    elif kind == "nested":
        d = rng.randint(0, (T - 1) // 2)
        x, y = 1 + d, T - d
    elif kind == "chain":
        x = i % T + 1
        y = min(T, x + 1)
    elif kind == "few":
        x, y = [(1, 2), (2, T), (T, T)][rng.randrange(3)] if T >= 2 else (1, 1)
    reqs.append((x, y))
print(T, n)
for x, y in reqs:
    print(x, y)
