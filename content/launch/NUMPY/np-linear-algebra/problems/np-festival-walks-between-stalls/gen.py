import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, lo, hi, kmax, kind = A[1], A[2], A[3], A[4], A[5]
print(t)
for _ in range(t):
    n = rng.randint(lo, hi)
    k = rng.randint(kmax // 2, kmax)
    if kind == "all":
        R = 2000000
        pts = [(rng.randint(0, 1000000), rng.randint(0, 1000000)) for _ in range(n)]
    elif kind == "grid":
        R = 1000
        pts = [(1000 * rng.randint(0, 3), 1000 * rng.randint(0, 3)) for _ in range(n)]
    elif kind == "slant":
        R = 5000
        pts = [(3000 * rng.randint(0, 3), 4000 * rng.randint(0, 3)) for _ in range(n)]
    else:
        R = rng.randint(0, 8)
        pts = [(rng.randint(0, 10), rng.randint(0, 10)) for _ in range(n)]
    print(n, R, k)
    for p in pts:
        print(*p)
