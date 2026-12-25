import random
import sys

# Args: seed n m kind (chain, spine, any, dead: long dead ends, diamonds, bypass, broken: no route)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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
if kind == "chain":
    print(n, n - 1)
    for i in range(1, n):
        print(i, i + 1)
elif kind in ("dead", "diamonds", "bypass", "broken"):
    label = list(range(2, n))
    rng.shuffle(label)
    label = [1] + label + [n]
    es = []
    if kind == "dead":
        # a short main route with long dead ends, and junk that only feeds into it
        h = n // 3
        route = list(range(h)) + [n - 1]
        es = list(zip(route, route[1:]))
        for i in range(h, 2 * h):
            es.append((rng.randrange(h) if i % 50 == h % 50 else i - 1, i))
        for i in range(2 * h, n - 1):
            es.append((i, rng.randrange(1, h)))
    elif kind == "diamonds":
        i = 0
        while i + 3 < n:
            es += [(i, i + 1), (i, i + 2), (i + 1, i + 3), (i + 2, i + 3)]
            i += 3
        es += [(j, j + 1) for j in range(i, n - 1)]
    elif kind == "bypass":
        # one long line jumps over the middle part
        es = [(i, i + 1) for i in range(n - 1)] + [(n // 4, 3 * n // 4)]
    else:
        es = [(i, i + 1) for i in range(n - 1) if i != n - 3]
    es = sorted(set(es))[: max(m, 0) or None]
    rng.shuffle(es)
    print(n, len(es))
    for a, b in es:
        print(label[a], label[b])
else:
    label = list(range(2, n))
    rng.shuffle(label)
    label = [1] + label + [n]
    es = set()
    if kind == "spine":
        for i in range(n - 1):
            es.add((i, i + 1))
        for _ in range(m):
            a = rng.randrange(n - 1)
            b = min(n - 1, a + rng.randint(2, 4))
            if b > a + 1 and rng.random() < 0.4:
                es.add((a, b))
    else:
        for u, v in edges(n, m):
            es.add((min(u, v) - 1, max(u, v) - 1))
    es = sorted(es)
    rng.shuffle(es)
    print(n, len(es))
    for a, b in es:
        print(label[a], label[b])
