import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**6
if kind == "tiny":
    xs = sorted(rng.sample(range(1, 2 * n + 3), n))
    ys = sorted(rng.sample(range(1, 2 * n + 3), n), reverse=True)
elif kind == "line":
    xs = list(range(1, n + 1))
    ys = list(range(n, 0, -1))
elif kind == "spread":
    xs = sorted(rng.sample(range(1, big + 1), n))
    ys = sorted(rng.sample(range(1, big + 1), n), reverse=True)
elif kind == "clusters":
    base = sorted(rng.sample(range(1, big // 1000), max(1, n // 4 + 1)))
    pool = sorted({b * 1000 + d for b in base for d in range(5)})
    xs = sorted(rng.sample(pool, n))
    ys = sorted(rng.sample(pool, n), reverse=True)
elif kind == "geo":
    steps = [rng.choice([1, 1, 1, 2, 500]) for _ in range(n)]
    xs, ys, cur = [], [], 0
    for s in steps:
        cur += s
        xs.append(cur)
    cur = 0
    for _ in range(n):
        cur += rng.choice([1, 1, 2, 3, 600])
        ys.append(cur)
    ys.reverse()
elif kind == "bend":
    xs = [i * i // 3 + i + 1 for i in range(n)]
    ys = [(n - i) * 3 + 1 if i > n // 2 else (n - i) * 400 for i in range(n)]
else:
    xs = [big - n + i + 1 for i in range(n)]
    ys = [big - i for i in range(n)]
print(n)
for a, b in zip(xs, ys):
    print(a, b)
