import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = A[3]
limit = 40000
es = []
qs = []
if kind == "path":
    es = [(i, i + 1) for i in range(1, n)][:limit]
    for j in range(q):
        a = rng.randint(1, n)
        b = rng.randint(1, n)
        qs.append((a, b))
elif kind == "broken":
    cut = n // 2
    es = [(i, i + 1) for i in range(1, n - 1) if i != cut][:limit]
    for j in range(q):
        a = rng.randint(1, max(1, n // 4))
        qs.append((a, n if j % 2 else rng.randint(cut + 1, n)))
elif kind == "star":
    half = max(2, n // 2)
    es = [(i, half) for i in range(1, half)] + [(half, i) for i in range(half + 1, n + 1)]
    es = es[:limit]
    for j in range(q):
        qs.append((rng.randint(1, n), rng.randint(1, n)))
elif kind == "tree":
    es = [(rng.randint(max(1, v - 3), v - 1), v) for v in range(2, n + 1)][:limit]
    for j in range(q):
        a = rng.randint(1, n)
        qs.append((a, min(n, a + rng.randint(0, 8 if n < 100 else 3000))))
elif kind == "grid":
    wide = 4
    es = [(v, v + wide) for v in range(1, n - wide + 1)]
    es += [(v, v + wide + 1) for v in range(1, n - wide) if rng.random() < 0.05]
    es = es[:limit]
    for j in range(q):
        a = rng.randint(1, n // 2)
        qs.append((a, rng.randint(a, n)))
elif kind == "blocks":
    for i in range(n - 1):
        if i % 50 != 49:
            es.append((i + 1, i + 2))
    es = es[:limit]
    for j in range(q):
        a = rng.randint(1, n)
        first = (a - 1) // 50 * 50 + 1
        b = rng.randint(a, min(n, first + 49)) if j % 3 else min(n, first + 50 + rng.randint(0, 40))
        qs.append((a, b))
else:
    m = min(limit, rng.randint(0, 2 * n) if n <= 20 else limit)
    for _ in range(m):
        u = rng.randint(1, n - 1)
        near = min(n, u + rng.randint(1, max(1, n // 20 + 2)))
        es.append((u, near))
    for j in range(q):
        a = rng.randint(1, n)
        b = rng.randint(a, min(n, a + max(2, n // 8))) if rng.random() < 0.8 else rng.randint(1, n)
        qs.append((a, b))
if len(A) > 4:
    es.sort(reverse=True)
else:
    rng.shuffle(es)
print(n, len(es), len(qs))
for e in es:
    print(*e)
for p in qs:
    print(*p)
