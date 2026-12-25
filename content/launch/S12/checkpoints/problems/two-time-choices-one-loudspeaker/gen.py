import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind == "small":
    top = 3 * n
    rows = [(rng.randint(0, top), rng.randint(0, top), rng.randint(1, 4)) for _ in range(n)]
elif kind == "same":
    rows = [(rng.randint(0, 4), rng.randint(0, 8), rng.randint(1, 3)) for _ in range(n)]
elif kind in ("planted", "tight"):
    at = 0
    step = 1000000 // (n + 1)
    good = []
    for i in range(n):
        d = step if kind == "tight" else rng.randint(1, max(1, step - 2))
        good.append((at, d))
        at += d
    rng.shuffle(good)
    for s, d in good:
        other = good[rng.randrange(n)][0] + rng.randint(0, max(0, d - 1))
        pair = [s, other]
        rng.shuffle(pair)
        rows.append((pair[0], pair[1], d))
elif kind == "chain":
    step = 1000000 // (n + 2)
    for i in range(n):
        rows.append((i * step, (i + 1) * step, step))
    if A[0] % 2:
        rows[-1] = (rows[-1][0], rows[-1][0], step)
    rng.shuffle(rows)
elif kind == "long":
    rows = [(rng.randint(0, 100), rng.randint(0, 100), 1000000) for _ in range(n)]
elif kind == "wide":
    half = n // 2
    for i in range(half):
        rows.append((rng.randint(0, 5), 500000 + i * 2, 1))
    for i in range(n - half):
        rows.append((10 + i, 500000 + i * 2 + 1, 1))
else:
    rows = [(rng.randint(0, 1000000), rng.randint(0, 1000000), rng.randint(1, max(1, 1000000 // n))) for _ in range(n)]
print(len(rows))
for row in rows:
    print(*row)
