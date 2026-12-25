import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, kind = A[1], A[2], A[3]
if kind == "full":
    g = [[1] * C for _ in range(R)]
elif kind == "empty":
    g = [[0] * C for _ in range(R)]
elif kind == "checker":
    g = [[1 - (i + j) % 2 for j in range(C)] for i in range(R)]
elif kind == "ring":
    g = [[1 if i in (0, R - 1) or j in (0, C - 1) else 0 for j in range(C)] for i in range(R)]
elif kind == "holes":
    g = [[0 if i % 2 == 1 and j % 2 == 1 else 1 for j in range(C)] for i in range(R)]
elif kind == "stripes":
    g = [[1 - i % 2 for _ in range(C)] for i in range(R)]
elif kind == "dense":
    g = [[1 if rng.random() < 0.85 else 0 for _ in range(C)] for _ in range(R)]
elif kind == "sparse":
    g = [[1 if rng.random() < 0.2 else 0 for _ in range(C)] for _ in range(R)]
else:
    g = [[rng.randrange(2) for _ in range(C)] for _ in range(R)]
print(R, C)
for line in g:
    print(*line)
