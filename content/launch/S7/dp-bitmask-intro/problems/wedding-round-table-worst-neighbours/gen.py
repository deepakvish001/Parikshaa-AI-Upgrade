import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top = A[1], A[2]
q = [[0] * n for _ in range(n)]
for i in range(n):
    for j in range(i + 1, n):
        q[i][j] = q[j][i] = rng.randint(0, top)
print(n)
for row in q:
    print(*row)
