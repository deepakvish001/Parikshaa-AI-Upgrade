import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, K, T, W, kind, top = A[1], A[2], A[3], A[4], A[5], A[6], A[7]
print(R, C, K, T, W)
for p in range(R * C):
    i, j = p // C, p % C
    if kind == "zero":
        row = [0] * (K + 1)
    elif kind == "convex":
        best = rng.randint(0, K)
        step = rng.randint(1, max(1, top // (K * K + 1)))
        row = [min(10000, step * (x - best) ** 2) for x in range(K + 1)]
    elif kind == "teeth":
        row = [rng.randint(0, top // 20) if x % 2 == (i // 2 + j // 3) % 2 else rng.randint(top // 2, top) for x in range(K + 1)]
    elif kind == "ends":
        row = [rng.randint(top // 2, top) for _ in range(K + 1)]
        row[0] = rng.randint(0, top // 10)
        row[K] = rng.randint(0, top // 10)
    elif kind == "pinned":
        row = [top] * (K + 1)
        if rng.random() < 0.25:
            row[rng.randint(0, K)] = 0
        else:
            row = [rng.randint(0, 3) for _ in range(K + 1)]
    elif kind == "wish":
        # every patch would like the same count, far from half of T
        row = [rng.randint(0, 5) + (0 if x == K else rng.randint(top // 8, top // 4)) for x in range(K + 1)]
    else:
        row = [rng.randint(0, top) for _ in range(K + 1)]
    print(*row)
