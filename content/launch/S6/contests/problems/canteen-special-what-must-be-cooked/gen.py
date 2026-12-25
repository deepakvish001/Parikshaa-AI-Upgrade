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


n, m, k, kind = A[1], A[2], A[3], A[4]
lab = perm(n)
links = []
top = rng.choice([3, 1000000])
t = [rng.randint(1, top) for _ in range(n)]
s = 0
ready = []
if kind == "random":
    links = [(min(u, v) - 1, max(u, v) - 1) for u, v in edges(n, m)]
    s = rng.randint(0, max(0, n // 3))
    ready = rng.sample(range(n), min(k, n))
elif kind == "path":
    links = [(i, i + 1) for i in range(n - 1)]
    t = [1000000] * n
    ready = rng.sample(range(n // 2, n), min(k, n - n // 2))
elif kind == "ladder":
    # pairs of items, both of a pair need both of the next pair
    for i in range(0, n - 3, 2):
        for a in (i, i + 1):
            for b in (i + 2, i + 3):
                if len(links) < m:
                    links.append((a, b))
    ready = rng.sample(range(max(0, n - 2), n), min(k, min(2, n)))
elif kind == "star":
    links = [(0, i) for i in range(1, n)]
    ready = rng.sample(range(1, n), min(k, n - 1))
elif kind == "sink":
    links = [(i, n - 1) for i in range(n - 1)][:m]
    ready = [n - 1] if k else []
elif kind == "cut":
    # a chain with a ready item in the middle: nothing below it is needed
    links = [(i, i + 1) for i in range(n - 1)]
    ready = [n // 3]
elif kind == "served":
    links = [(min(u, v) - 1, max(u, v) - 1) for u, v in edges(n, m)]
    ready = list(set([s] + rng.sample(range(n), min(k, n))))
rng.shuffle(links)
rng.shuffle(ready)
print(n, len(links), len(ready), lab[s])
times = [0] * n
for i in range(n):
    times[lab[i] - 1] = t[i]
print(*times)
for a, b in links:
    print(lab[a], lab[b])
if ready:
    print(*[lab[v] for v in ready])
