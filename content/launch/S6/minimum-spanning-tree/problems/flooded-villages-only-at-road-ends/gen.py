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


n, m, conn, share = A[1], A[2], A[3], A[4]
es = edges(n, m, conn == 1)
flags = [1 if rng.randint(1, 100) <= share else 0 for _ in range(n)]
if conn == 1 and share < 100:
    dry = [i + 1 for i in range(n) if not flags[i]] or [1]
    flags[dry[0] - 1] = 0
    have = set((min(u, v), max(u, v)) for u, v in es)
    order = dry[:]
    rng.shuffle(order)
    extra = [(order[i], order[rng.randrange(i)]) for i in range(1, len(order))]
    extra += [(i + 1, rng.choice(order)) for i in range(n) if flags[i]]
    es = (extra + es)[: max(m, len(extra))]
    rng.shuffle(es)
print(n, len(es))
print(*flags)
for u, v in es:
    print(u, v, rng.randint(1, A[5]))
