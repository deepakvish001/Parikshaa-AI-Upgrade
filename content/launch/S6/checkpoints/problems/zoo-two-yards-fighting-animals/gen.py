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


n, kind = A[1], A[2]
if kind == "chain":
    print(n, n - 1)
    for i in range(n - 1, 0, -1):
        print(i + 1, i)
else:
    m = A[3]
    if kind == "bip":
        lab = [rng.randrange(2) for _ in range(n + 1)]
        out = [e for e in edges(n, m * 2) if lab[e[0]] != lab[e[1]]][:m]
    else:
        out = edges(n, m)
    print(n, len(out))
    for u, v in out:
        print(u, v)
