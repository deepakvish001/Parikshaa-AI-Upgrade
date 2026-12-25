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


n, m, kind = A[1], A[2], A[3]
top = n * (n - 1) // 2
m = min(m, top)
s, t = rng.sample(range(1, n + 1), 2)
pairs = []
if kind == "random":
    pairs = edges(n, m)
elif kind == "connected":
    pairs = edges(n, max(m, n - 1), connected=True)
elif kind in ("complete", "nearcomplete", "nost"):
    pairs = [(i, j) for i in range(1, n + 1) for j in range(i + 1, n + 1)]
    rng.shuffle(pairs)
    if kind == "nearcomplete":
        pairs = pairs[m // 8 + 1:]
    if kind == "nost":
        pairs = [p for p in pairs if set(p) != {s, t}]
elif kind in ("path", "cycle"):
    order = perm(n)
    s, t = order[0], order[-1] if kind == "path" else order[n // 2]
    pairs = [(order[i], order[i + 1]) for i in range(n - 1)]
    if kind == "cycle" and n > 2:
        pairs.append((order[-1], order[0]))
elif kind == "bipartite":
    half = n // 2
    order = perm(n)
    s, t = order[0], order[-1]
    pairs = [(a, b) for a in order[:half] for b in order[half:]]
elif kind == "middle":
    mid = [x for x in range(1, n + 1) if x not in (s, t)]
    pairs = [(s, x) for x in mid] + [(x, t) for x in mid]
elif kind == "clique_plus":
    order = perm(n)
    s, t = order[0], order[-1]
    core = order[1:-1]
    pairs = [(a, b) for i, a in enumerate(core) for b in core[i + 1:]]
    if core:
        pairs += [(s, core[0]), (core[-1], t)]
elif kind == "isolated":
    pairs = [p for p in edges(n, m) if s not in p]
elif kind == "ladder":
    order = perm(n)
    s, t = order[0], order[-1]
    pairs = [(order[i], order[j]) for i in range(n) for j in (i + 1, i + 2) if j < n]
pairs = [(a, b) if rng.random() < 0.5 else (b, a) for a, b in pairs]
rng.shuffle(pairs)
print(n, len(pairs), s, t)
for a, b in pairs:
    print(a, b)
