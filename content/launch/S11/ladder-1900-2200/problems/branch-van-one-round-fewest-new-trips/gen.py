import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
edges = []
def ring(nodes):
    for i in range(len(nodes)):
        edges.append((nodes[i], nodes[(i + 1) % len(nodes)]))
ids = list(range(1, n + 1))
rng.shuffle(ids)
if kind == "cycles":
    i = 0
    while i + 1 < n and len(edges) < m:
        size = min(rng.randint(2, 3), n - i, m - len(edges))
        if size < 2:
            break
        ring(ids[i:i + size])
        i += size
elif kind == "mixed":
    i = 0
    while i + 1 < n and len(edges) < m:
        size = min(rng.randint(2, 4), n - i)
        block = ids[i:i + size]
        if rng.random() < 0.5 and len(edges) + size <= m:
            ring(block)
        else:
            for j in range(size - 1):
                if len(edges) < m:
                    a, b = block[j], block[j + 1]
                    edges.append((a, b) if rng.random() < 0.5 else (b, a))
        i += size
elif kind == "star":
    for i in range(1, min(n, m + 1)):
        edges.append((ids[0], ids[i]))
elif kind == "parallel":
    for i in range(m):
        edges.append((ids[0], ids[1]))
elif kind == "bigcycle":
    ring(ids[:min(n, m)])
elif kind == "matching":
    for i in range(min(n // 2, m)):
        edges.append((ids[2 * i], ids[2 * i + 1]))
elif kind == "none":
    pass
else:
    for i in range(m):
        a, b = rng.sample(range(1, n + 1), 2)
        edges.append((a, b))
rng.shuffle(edges)
print(n, len(edges))
for a, b in edges:
    print(a, b)
