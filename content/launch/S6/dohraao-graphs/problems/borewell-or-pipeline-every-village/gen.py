import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, top, kind = A[1], A[2], A[3], A[4]
low = top // 2 if kind == "dear" else 1
print(n, m)
print(*arr(n, low, top))
for _ in range(m):
    u = rng.randint(1, n)
    v = rng.randint(1, n - 1)
    if v >= u:
        v += 1
    print(u, v, rng.randint(1, top if kind != "cheap" else max(1, top // 10)))
