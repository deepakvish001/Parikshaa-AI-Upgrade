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
if kind == "path":
    p = perm(n)
    es = [(p[i], p[i + 1]) for i in range(min(m, n - 1))]
    rng.shuffle(es)
elif kind == "groups":
    p = perm(n)
    cuts = sorted(rng.sample(range(1, n), A[4] - 1)) if n > 1 else []
    es = []
    for lo, hi in zip([0] + cuts, cuts + [n]):
        es += [(p[i], p[i + 1]) for i in range(lo, hi - 1)]
    rng.shuffle(es)
    es = es[:m]
else:
    es = edges(n, m)
print(n, len(es))
for a, b in es:
    print(a, b)
