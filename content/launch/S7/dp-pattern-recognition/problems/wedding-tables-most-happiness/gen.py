import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, s, lo, hi = A[1], A[2], A[3], A[4]
like = [[0] * n for _ in range(n)]
for i in range(n):
    for j in range(i + 1, n):
        like[i][j] = like[j][i] = rng.randint(lo, hi)
print(n, s)
for row in like:
    print(*row)
