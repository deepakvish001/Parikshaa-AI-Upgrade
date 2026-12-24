import random
import sys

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
