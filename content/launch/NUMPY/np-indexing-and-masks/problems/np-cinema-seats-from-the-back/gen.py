import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, top, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = top if kind in ("full", "one", "half") else rng.randint(1, top)
    k = 1 if kind == "one" else max(1, n // 2) if kind == "half" else rng.randint(1, 3) if kind == "full" else rng.randint(1, n + 2)
    if kind == "miss":
        n = max(3, n)
        k = rng.randint(2, n - 1)
        if (n - 1) % k == 0:
            n += 1
    print(n, k)
    print(*arr(n, -9, 9))
