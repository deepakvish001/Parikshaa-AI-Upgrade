import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi_dim, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    m = rng.randint(1, hi_dim)
    n = rng.randint(1, hi_dim)
    print(m, n)
    for _ in range(m):
        if kind == "half":
            row = [rng.randint(-8, 8) * 100 + 50 for _ in range(n)]
        elif kind == "tiehalf":
            row = [rng.randint(-20, 20) * 100 for _ in range(n)]
            row[rng.randrange(n)] += 50
        elif kind == "small":
            row = [rng.randint(-600, 600) for _ in range(n)]
        elif kind == "quarter":
            row = [rng.randint(-12, 12) * 25 for _ in range(n)]
        else:
            row = [rng.randint(-10**7, 10**7) for _ in range(n)]
        print(*row)
