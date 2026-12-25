import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, lo, hi, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    n = rng.randint(lo, hi)
    k = n if kind == "square" else rng.randint(lo, hi)
    a = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            if i != j and kind != "diag":
                a[i][j] = 4 * rng.randint(0, 3)
        a[i][i] = sum(a[i]) + 4 * rng.randint(1, 5)
    print(n, k)
    for row in a:
        print(*row)
    for _ in range(k):
        m = [rng.randint(0, 40) * (4 if kind == "whole" else 1) for _ in range(n)]
        print(*[sum(a[i][j] * m[j] for j in range(n)) // 4 for i in range(n)])
