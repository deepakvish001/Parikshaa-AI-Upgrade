import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
a, b, e, k = A[2], A[3], A[4], A[5]
rows = []
if kind == "path":
    for i in range(1, min(a, b) + 1):
        rows.append((i, i))
        if i < min(a, b):
            rows.append((i + 1, i))
    rng.shuffle(rows)
    rows = rows[:e]
elif kind == "full":
    rows = [(i, j) for i in range(1, a + 1) for j in range(1, b + 1)]
    rng.shuffle(rows)
    rows = rows[:e]
elif kind == "star":
    rows = [(1, rng.randint(1, b)) if i % 2 else (rng.randint(1, a), 1) for i in range(e)]
elif kind == "same":
    rows = [(1, 1)] * e
elif kind == "matching":
    rows = [(i % min(a, b) + 1, i % min(a, b) + 1) for i in range(e)]
elif kind == "regular":
    while len(rows) < e:
        p = list(range(1, min(a, b) + 1))
        rng.shuffle(p)
        rows += [(i + 1, p[i]) for i in range(len(p))]
    rows = rows[:e]
elif kind == "skew":
    rows = [(min(a, int(rng.expovariate(1.0)) + 1), min(b, int(rng.expovariate(0.5)) + 1)) for _ in range(e)]
else:
    rows = [(rng.randint(1, a), rng.randint(1, b)) for _ in range(e)]
print(a, b, len(rows), k)
for x, y in rows:
    print(x, y)
