import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, q, kind = A[1], A[2], A[3]
edges_ = []
def add(u, v):
    edges_.append((u, v) if rng.random() < 0.5 else (v, u))
if kind == "path":
    for i in range(2, n + 1):
        add(i - 1, i)
elif kind == "star":
    for i in range(2, n + 1):
        add(1, i)
elif kind == "ring":
    for i in range(1, n + 1):
        add(i, i % n + 1) if n > 2 or i == 1 else None
elif kind == "triangles":
    for i in range(2, n + 1, 2):
        base = rng.randint(1, i - 1)
        add(base, i)
        if i + 1 <= n:
            add(i, i + 1)
            add(i + 1, base)
elif kind == "chainrings":
    for i in range(2, n + 1):
        add(i - 1, i)
    for i in range(1, n - 2, 5):
        add(i, i + 3)
elif kind == "broom":
    for i in range(2, n + 1):
        add(i - 1 if i <= n // 2 else n // 2, i)
else:
    for i, p in enumerate(parents(n, "random")):
        add(p, i + 2)
    extra = {"tree": 0, "sparse": max(1, n // 4), "dense": 2 * n}[kind]
    for _ in range(min(extra, 60000 - len(edges_))):
        u = rng.randrange(1, n + 1)
        add(u, (u - 1 + rng.randrange(1, n)) % n + 1)
label = perm(n)
left = 60000 if n > 100 else 10**9
fleets = []
for t in range(q):
    if n > 100:
        if q > 1000:
            k = min(n, left - (q - t - 1), rng.choice([1, 2, 2, 3]))
            if t < 3:
                k = 4000
        else:
            k = min(n, left // (q - t))
    else:
        k = rng.randint(1, min(n, 2 + t % 6))
    k = max(1, k)
    left -= k
    fleets.append([k] + rng.sample(range(1, n + 1), k))
print(n, len(edges_), q)
for u, v in edges_:
    print(label[u - 1], label[v - 1])
for f in fleets:
    print(f[0], *[label[x - 1] for x in f[1:]])
