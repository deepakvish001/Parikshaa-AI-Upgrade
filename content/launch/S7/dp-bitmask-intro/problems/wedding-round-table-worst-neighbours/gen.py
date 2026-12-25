import random
import sys

# Modes (Args: seed mode):
#   open: a calm chain of seats whose two ends quarrel badly
#   sum: the circle with the smallest total has a worse single pair
#   huge: every quarrel level is close to 10^9
#   ring: one hidden calm circle among loud pairs
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n = A[1], 15
    lo, hi = (999999000, 10**9) if mode == "huge" else (500000, 1000000)
    q = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            q[i][j] = q[j][i] = rng.randint(lo, hi)
    order = rng.sample(range(n), n)

    def put(i, j, v):
        q[order[i]][order[j]] = q[order[j]][order[i]] = v

    if mode != "huge":
        for i in range(n):
            put(i, (i + 1) % n, rng.randint(1000, 2000))
    if mode == "open":
        put(n - 1, 0, 1000000)
    if mode == "sum":
        for i in range(n - 1):
            put(i, i + 1, 1)
        put(n - 1, 0, 400000)
        for i in range(n):
            put(2 * i % n, 2 * (i + 1) % n, 300000)
    print(n)
    for row in q:
        print(*row)
    sys.exit()

n, top = A[1], A[2]
q = [[0] * n for _ in range(n)]
for i in range(n):
    for j in range(i + 1, n):
        q[i][j] = q[j][i] = rng.randint(0, top)
print(n)
for row in q:
    print(*row)
