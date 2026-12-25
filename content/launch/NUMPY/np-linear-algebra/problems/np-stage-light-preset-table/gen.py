import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, lo, hi, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    n = rng.randint(lo, hi)
    if kind == "full":
        m = [[rng.randint(-30, 30) for _ in range(n)] for _ in range(n)]
    else:
        r = rng.randint(0, n) if kind == "mix" else max(0, n - rng.randint(2, 3))
        b = [[rng.randint(-2, 2) for _ in range(r)] for _ in range(n)]
        c = [[rng.randint(-2, 2) for _ in range(n)] for _ in range(r)]
        m = [[sum(b[i][k] * c[k][j] for k in range(r)) for j in range(n)] for i in range(n)]
    print(n)
    for row in m:
        print(*row)
