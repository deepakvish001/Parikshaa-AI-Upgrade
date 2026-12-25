import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, size, hi, kind = A[1], A[2], A[3], A[4]
rows = []
if kind == "same":
    base = sorted(rng.sample(range(1, hi + 1), size))
    rows = [list(base) for _ in range(k)]
elif kind == "none":
    for i in range(k):
        rows.append(sorted(rng.randint(1, hi) * 2 + (i % 2) for _ in range(size)))
elif kind == "shared":
    shared = rng.sample(range(1, hi + 1), rng.randint(1, max(1, size // 2)))
    for i in range(k):
        rest = [rng.randint(1, hi) for _ in range(size - len(shared))]
        rows.append(sorted(shared + rest))
elif kind == "empty":
    rows = [sorted(rng.randint(1, hi) for _ in range(size)) for _ in range(k)]
    rows[rng.randrange(k)] = []
elif kind == "onevalue":
    rows = [[hi] * size for _ in range(k)]
elif kind == "lastday":
    base = sorted(rng.sample(range(1, hi + 1), size))
    rows = [list(base) for _ in range(k - 1)]
    rows.append([base[-1]])
elif kind == "manydays":
    rows = [[7, hi] for _ in range(k)]
else:
    rows = [sorted(rng.randint(1, hi) for _ in range(rng.randint(1, size))) for _ in range(k)]
print(len(rows))
for row in rows:
    print(len(row), *row)
