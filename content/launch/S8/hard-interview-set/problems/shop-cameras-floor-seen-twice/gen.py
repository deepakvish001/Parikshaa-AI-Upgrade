import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
print(n)
if mode == "nest":
    xs = sorted(rng.sample(range(0, 10**9), 2 * n))
    ys = sorted(rng.sample(range(0, 10**9), 2 * n))
    rows = [(xs[i], ys[i], xs[2 * n - 1 - i], ys[2 * n - 1 - i]) for i in range(n)]
    rng.shuffle(rows)
    for r in rows:
        print(*r)
else:
    top = {"tiny": 8, "small": 40, "big": 10**9}[mode]
    for _ in range(n):
        x1, x2 = sorted(rng.sample(range(top + 1), 2))
        y1, y2 = sorted(rng.sample(range(top + 1), 2))
        print(x1, y1, x2, y2)
