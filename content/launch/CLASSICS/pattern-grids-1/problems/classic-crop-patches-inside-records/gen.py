import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, kind = A[1], A[2], A[3]
def noise(p):
    return [[1 if rng.random() < p else 0 for _ in range(C)] for _ in range(R)]
full = [[1] * C for _ in range(R)]
if kind == "full":
    a, b = full, full
elif kind == "onehole":
    a = [line[:] for line in full]
    a[R - 1][C - 1] = 0
    b = full
elif kind == "checker":
    b = [[(i + j + 1) % 2 for j in range(C)] for i in range(R)]
    a = noise(0.5)
elif kind == "snake":
    b = [[1 if i % 2 == 0 or j == (C - 1 if i % 4 == 1 else 0) else 0 for j in range(C)] for i in range(R)]
    a = [line[:] for line in b]
elif kind == "comb":
    b = [[1 if j % 2 == 0 or i == 0 else 0 for j in range(C)] for i in range(R)]
    a = [line[:] for line in b]
    a[R - 1][0] = 0
elif kind == "bars":
    b = [[1 - i % 2 for _ in range(C)] for i in range(R)]
    a = [line[:] for line in b]
    for i in range(0, R, 4):
        a[i][rng.randrange(C)] = 0
elif kind == "inside":
    a = noise(0.7)
    b = [[v if rng.random() < 0.85 else 0 for v in line] for line in a]
elif kind == "nearly":
    b = noise(0.55)
    a = [[v if rng.random() < 0.9 else 1 - v for v in line] for line in b]
elif kind == "empty":
    a, b = noise(0.5), [[0] * C for _ in range(R)]
elif kind == "sparse":
    a, b = noise(0.8), noise(0.3)
else:
    a, b = noise(0.6), noise(0.5)
print(R, C)
for line in a + b:
    print("".join(map(str, line)))
