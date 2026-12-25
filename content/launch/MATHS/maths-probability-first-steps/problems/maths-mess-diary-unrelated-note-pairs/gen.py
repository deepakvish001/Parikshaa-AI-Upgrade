import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = [[0] * m for _ in range(n)]
if kind == "random":
    p = [rng.choice([0.25, 0.5, 0.75]) for _ in range(m)]
    rows = [[1 if rng.random() < p[i] else 0 for i in range(m)] for _ in range(n)]
elif kind == "constant":
    col = [rng.choice([0, 1, 2]) for _ in range(m)]
    rows = [[rng.randint(0, 1) if col[i] == 2 else col[i] for i in range(m)] for _ in range(n)]
elif kind == "apart":
    for d in range(n):
        rows[d][rng.randrange(m)] = 1
else:
    x = max(1, int(n ** 0.5))
    if n >= 100:
        x = rng.choice([d for d in range(2, n) if n % d == 0 and 8 <= d <= n // 8] or [x])
    y = max(1, n // x)
    cols = []
    for i in range(m):
        side = i % 2
        size = x if side == 0 else y
        cut = rng.randint(0, size)
        cols.append((side, cut))
    for d in range(n):
        for i, (side, cut) in enumerate(cols):
            v = (d % x) if side == 0 else (d // x) % y
            rows[d][i] = 1 if v < cut else 0
    if kind == "near":
        for i in range(0, m, 3):
            d = rng.randrange(n)
            rows[d][i] ^= 1
    rng.shuffle(rows)
print(n, m)
for r in rows:
    print("".join(map(str, r)))
