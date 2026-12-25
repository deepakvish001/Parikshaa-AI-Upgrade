import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
W = 10**9 if kind in ("big", "bigpath") else (3 if kind in ("tiny", "random") else 20)
def weight():
    return rng.randint(W // 2, W) if W > 20 else rng.randint(0, W)
lab = list(range(1, m + 1))
rng.shuffle(lab)
edges = []
if kind == "random":
    edges = [(rng.randint(1, m), rng.randint(1, m)) for _ in range(n)]
elif kind in ("path", "bigpath"):
    edges = [(lab[i], lab[i + 1]) for i in range(min(n, m - 1))]
    if kind == "bigpath":
        edges = [(lab[i + 1], lab[i]) for i in range(min(n, m - 1))]
elif kind == "ring":
    k = min(n, m)
    edges = [(lab[i], lab[(i + 1) % k]) for i in range(k)]
elif kind == "star":
    edges = [(lab[i], lab[0]) for i in range(1, min(n + 1, m))]
elif kind == "over":
    edges = [(lab[i], lab[rng.randint(0, i - 1)]) for i in range(1, min(n - 1, m))]
    k = len(edges) + 1
    while len(edges) < n:
        edges.append((lab[rng.randrange(k)], lab[rng.randrange(k)]))
else:
    at = 0
    while at < m and len(edges) < n:
        size = rng.randint(1, max(2, m // 3 if kind != "tiny" else 3))
        part = lab[at:at + size]
        at += len(part)
        for i in range(1, len(part)):
            back = rng.randint(max(0, i - 3), i - 1)
            edges.append((part[i], part[back]))
        if rng.random() < 0.5:
            edges.append((rng.choice(part), rng.choice(part)))
    edges = edges[:n]
if not edges:
    edges = [(1, 1)]
edges = [(a, b) if kind == "bigpath" or rng.random() < 0.5 else (b, a) for a, b in edges]
if kind != "path":
    rng.shuffle(edges)
print(len(edges), m)
for a, b in edges:
    print(a, b, weight())
