import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, d, q, kind = A[1], A[2], A[3], A[4], A[5]
es = []
if kind == "path" or kind == "long":
    es = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    es = [(i, n) for i in range(1, n)]
elif kind == "near":
    for i in range(m):
        a = rng.randint(1, max(1, n - 1))
        if n > 1:
            es.append((a, rng.randint(a + 1, min(n, a + 3))))
elif n > 1:
    for i in range(m):
        a = rng.randint(1, n - 1)
        es.append((a, rng.randint(a + 1, n)))
es = es[:m]
if kind == "stuck":
    es = []
s = [rng.randint(1, n) for _ in range(d)]
if kind == "long":
    if n > 1:
        s = [rng.choice([n, n - 1]) for _ in range(d)]
print(n, len(es), d, q)
for a, b in es:
    print(a, b)
print(*s)
for j in range(q):
    if kind in ("long", "path"):
        a = rng.randint(1, max(1, d // 20))
        b = rng.randint(max(a, d - d // 20), d)
    else:
        a = rng.randint(1, d)
        b = rng.randint(1, d)
        a, b = min(a, b), max(a, b)
    print(a, b)
