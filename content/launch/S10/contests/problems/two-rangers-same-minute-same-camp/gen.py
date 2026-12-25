import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
es = []
def classes(nodes, p, extra):
    k = len(nodes)
    k2 = k - k % p if k >= p else k
    if k < 2:
        return
    ring = nodes[:k2]
    for i in range(len(ring)):
        es.append((ring[i], ring[(i + 1) % len(ring)]))
    for j in range(k2, k):
        i = rng.randrange(k2)
        es.append((ring[i], nodes[j]))
        es.append((nodes[j], ring[(i + 2) % k2]))
    for _ in range(extra):
        i = rng.randrange(k2)
        step = 1 + p * rng.randrange(max(1, k2 // p))
        es.append((ring[i], ring[(i + step) % k2]))
nodes = list(range(1, n + 1))
rng.shuffle(nodes)
if kind == "random":
    es = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind in ("period2", "period3", "period4", "period6"):
    p = int(kind[6:])
    classes(nodes, p, max(0, m - n - 5))
elif kind == "zones":
    i = 0
    prev = None
    while i < n:
        size = rng.randint(1, max(2, n // 4))
        part = nodes[i:i + size]
        i += size
        classes(part, rng.randint(1, 4), rng.randint(0, 2))
        if prev:
            for _ in range(rng.randint(1, 3)):
                es.append((rng.choice(prev), rng.choice(part)))
        prev = part
elif kind == "ring":
    es = [(nodes[i], nodes[(i + 1) % n]) for i in range(n)]
elif kind == "ringloop":
    es = [(nodes[i], nodes[(i + 1) % n]) for i in range(n)]
    es.append((nodes[n // 2], nodes[n // 2]))
elif kind == "theta":
    es = [(nodes[i], nodes[(i + 1) % n]) for i in range(n)]
    g = rng.choice([2, 4, 5, 8]) if n > 8 else 2
    es.append((nodes[n - 1 - g], nodes[0]))
elif kind == "star":
    for i in range(1, n):
        es.append((nodes[0], nodes[i]))
        es.append((nodes[i], nodes[0]))
elif kind == "dag":
    for _ in range(m):
        a, b = rng.randrange(n), rng.randrange(n)
        if a != b:
            es.append((nodes[min(a, b)], nodes[max(a, b)]))
elif kind == "pairs":
    for i in range(0, n - 1, 2):
        es.append((nodes[i], nodes[i + 1]))
        es.append((nodes[i + 1], nodes[i]))
        if i + 2 < n:
            es.append((nodes[i + 1], nodes[i + 2]))
        if rng.random() < 0.3:
            es.append((nodes[i], nodes[i]))
else:
    es = [(nodes[i], nodes[(i + 1) % n]) for i in range(n)]
    es += [(nodes[0], nodes[0])]
es = es[:m]
rng.shuffle(es)
print(n, len(es))
for a, b in es:
    print(a, b)
