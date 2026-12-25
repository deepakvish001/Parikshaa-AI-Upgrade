import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, K, kind, most = A[1:5]
x = [[rng.randint(0, most) for _ in range(K)] for _ in range(n)]
if kind == "full":
    x = [[most] * K for _ in range(n)]
elif kind == "sparse":
    x = [[rng.randint(1, most) if rng.random() < 0.3 else 0 for _ in range(K)] for _ in range(n)]
    for row in x:
        if not any(row):
            row[rng.randrange(K)] = 1
elif kind == "chain":
    # star j joins only two neighbouring groups of diaries
    x = [[0] * K for _ in range(n)]
    for i in range(n):
        j = i * K // n
        x[i][j] = rng.randint(1, most)
        if j + 1 < K and (rng.random() < 0.5 or i + 1 == n or (i + 1) * K // n > j):
            x[i][j + 1] = rng.randint(1, most)
elif kind == "split":
    cut = max(1, K // 2)
    x = [[v if (j < cut) == (i % 2 == 0) else 0 for j, v in enumerate(row)] for i, row in enumerate(x)]
    for i, row in enumerate(x):
        if not any(row):
            row[0 if i % 2 == 0 else K - 1] = 1
elif kind == "empty":
    x[rng.randrange(n)] = [0] * K
elif kind == "last-empty":
    x[-1] = [0] * K
elif kind == "one-star":
    j = rng.randrange(K)
    x = [[rng.randint(1, most) if t == j else 0 for t in range(K)] for _ in range(n)]
elif kind == "same":
    x = [list(x[0]) for _ in range(n)]
    for row in x:
        row[0] = max(1, row[0])
elif kind == "ones":
    x = [[1] * K for _ in range(n)]
print(n, K)
for row in x:
    print(*row)
