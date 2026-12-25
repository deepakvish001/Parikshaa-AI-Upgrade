import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, err, kind = A[1], A[2], A[3], A[4]
print(n)
if kind == "same":
    v = rng.randint(1, top)
    rows = [(v, rng.randint(0, err)) for _ in range(n)]
elif kind == "apart":
    step = 2 * err + 1
    rows = [(1 + i * step, err) for i in range(n)]
    rng.shuffle(rows)
elif kind == "touch":
    step = 2 * err
    rows = [(1 + i * step, err) for i in range(n)]
    for i in range(0, n, 3):
        rows[i] = (rows[i][0], max(0, err - 1))
    rng.shuffle(rows)
elif kind == "wide":
    step = 4
    rows = [(10 + i * step, 1) for i in range(n - 1)] + [(10 + (n - 1) * step, rng.randint(step * n // 2, step * n))]
    rng.shuffle(rows)
else:
    rows = [(rng.randint(1, top), rng.randint(0, err)) for _ in range(n)]
for t, e in rows:
    print(t, e)
