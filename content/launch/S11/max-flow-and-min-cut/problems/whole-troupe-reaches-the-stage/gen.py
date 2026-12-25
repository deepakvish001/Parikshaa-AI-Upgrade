import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, hi, kind = A[1], A[2], A[3], A[4], A[5]
es = []
if kind == "random":
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        es.append((u, v, rng.randint(1, hi)))
elif kind == "chain":
    es = [(i, i + 1, hi) for i in range(1, n)]
    for _ in range(m - len(es)):
        a, b = sorted(rng.sample(range(1, n + 1), 2))
        es.append((b, a, rng.randint(1, hi)))
elif kind == "two":
    es = [(1, n, 1)]
    way = [1] + list(range(2, n)) + [n]
    es += [(a, b, hi) for a, b in zip(way, way[1:])]
elif kind == "cross":
    half = (n - 2) // 2
    top = list(range(2, 2 + half))
    low = list(range(2 + half, 2 + 2 * half))
    a = [1] + top + [n]
    b = [1] + low + [n]
    es = [(x, y, hi) for x, y in zip(a, a[1:])] + [(x, y, hi) for x, y in zip(b, b[1:])]
    es.append((top[0], low[-1], hi))
elif kind == "cut":
    for _ in range(m):
        u, v = rng.sample(range(1, n), 2) if n > 2 else (n, 1)
        es.append((u, v, rng.randint(1, hi)))
else:
    way = [1] + list(range(2, n - 1)) + [n - 1, n]
    es = [(a, b, 1) for a, b in zip(way, way[1:])]
    seen = set()
    while len(es) < m:
        a, b = sorted(rng.sample(range(1, n), 2))
        es.append((a, b, rng.randint(1, hi)))
es = es[:m]
rng.shuffle(es)
print(n, len(es), k)
for e in es:
    print(*e)
