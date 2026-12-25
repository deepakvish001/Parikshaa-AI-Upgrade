import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = size if kind in ("max", "min", "big") else rng.randint(1, size)
    if kind == "max":
        row = [10**9] * n
    elif kind == "min":
        row = [-10**9] * n
    elif kind == "loss":
        row = [rng.randint(-9, -1) for _ in range(n)]
    elif kind == "ties":
        row = [rng.randint(0, 1) for _ in range(n)]
    elif kind == "up":
        row = sorted(rng.randint(-50, 50) for _ in range(n))
    elif kind == "down":
        row = sorted((rng.randint(-50, 50) for _ in range(n)), reverse=True)
    elif kind == "big":
        row = [rng.randint(-10**9, 10**9) for _ in range(n)]
    else:
        row = [rng.randint(-20, 20) for _ in range(n)]
    print(n)
    print(*row)
