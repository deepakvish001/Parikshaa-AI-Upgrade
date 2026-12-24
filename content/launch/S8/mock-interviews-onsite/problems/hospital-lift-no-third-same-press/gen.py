import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == 2:
    print(n, 1, 2, 2, 2, 0)
else:
    s, t = rng.randint(1, n), rng.randint(1, n)
    if kind == 0:
        u, d = rng.randint(1, max(1, n // 3)), rng.randint(1, max(1, n // 3))
        m = rng.randint(0, n // 4)
    else:
        u, d = rng.randint(2, 40), rng.randint(2, 40)
        m = rng.randint(0, n // 50)
    others = [f for f in range(1, n + 1) if f != s and f != t]
    closed = rng.sample(others, min(m, len(others)))
    print(n, s, t, u, d, len(closed))
    if closed:
        print(*closed)
