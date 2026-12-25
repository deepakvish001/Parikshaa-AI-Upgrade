import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[3]
m = A[2]
def pair(lo, hi):
    a = rng.randrange(lo, hi + 1)
    b = rng.randrange(lo, hi)
    return (a, b + 1 if b >= a else b)
es = []
if kind == "random":
    es = [pair(1, n) for _ in range(m)]
elif kind == "triangles":
    t = 0
    while len(es) < m:
        a = (3 * t) % (n - n % 3) + 1
        t += 1
        es += [(a, a + 1), (a + 1, a + 2), (a + 2, a)]
        if t % 4 == 0:
            es += [pair(1, n)]
    es = es[:m]
elif kind == "bridged":
    t = n // 3
    for i in range(t):
        a = 3 * i + 1
        es += [(a, a + 1), (a + 1, a + 2), (a + 2, a)]
    order = list(range(1, t))
    rng.shuffle(order)
    for i in order:
        es += [(1, 3 * i + 1), (3 * i + 1, 1)]
    es = es[:m]
elif kind == "path":
    es = [(i, i + 1) for i in range(1, min(n, m + 1))]
    if m > len(es):
        es.append((1, n))
    while len(es) < m:
        es.append(pair(1, n))
elif kind == "star":
    es = [(1, 2 + i % (n - 1)) for i in range(m)]
elif kind == "double":
    while len(es) < m:
        e = pair(1, n)
        es += [e, e]
    es = es[:m]
else:
    es = [pair(1, 2) for _ in range(m)]
es = [(v, u) if rng.randrange(2) else (u, v) for u, v in es]
print(n, len(es))
for e in es:
    print(*e)
