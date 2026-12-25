import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


seed, n, m, kind = A
E = []
if kind == "random":
    E = edges(n, m)
elif kind == "connected":
    E = edges(n, max(m, n - 1), True)
elif kind == "cycle":
    E = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "cycles":
    at = 1
    while at + 2 <= n:
        size = min(rng.choice([3, 3, 4, 5]), n - at + 1)
        for i in range(size):
            E.append((at + i, at + (i + 1) % size))
        at += size
elif kind == "star":
    E = [(1, i) for i in range(2, n + 1)]
elif kind == "flower":
    c = n
    i = 1
    while i + 1 < n:
        E += [(c, i), (i, i + 1), (i + 1, c)]
        i += 2
elif kind == "tail":
    E = [(i, i % (n - 1) + 1) for i in range(1, n)] + [(n - 1, n)]
elif kind == "chain":
    i = 1
    while i + 2 <= n:
        E += [(i, i + 1), (i + 1, i + 2), (i + 2, i)]
        i += 2
elif kind == "bigcycleflower":
    half = n // 2
    E = [(i, i % half + 1) for i in range(1, half + 1)]
    for i in range(half + 1, n, 2):
        E += [(half, i), (i, i + 1), (i + 1, half)]
name = perm(n)
E = [(name[u - 1], name[v - 1]) if rng.random() < 0.5 else (name[v - 1], name[u - 1]) for u, v in E]
rng.shuffle(E)
E = E[:50000]
print(n, len(E))
for u, v in E:
    print(u, v)
