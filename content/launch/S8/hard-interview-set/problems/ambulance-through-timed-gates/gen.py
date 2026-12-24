import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top = A[1], A[2], A[3]
if len(A) > 4:
    print(n, n - 1)
    for i in range(n - 1, 0, -1):
        print(i, i + 1, rng.randint(1, 3), rng.randint(3, 6), rng.randint(0, 3))
else:
    print(n, m)
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        w = rng.randint(1, top)
        print(u, v, w, rng.randint(max(1, w - 1), min(10000, 2 * w)), rng.randint(0, top))
