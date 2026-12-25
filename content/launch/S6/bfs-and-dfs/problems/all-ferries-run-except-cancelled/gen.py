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
s = rng.randint(1, n)
if kind == "stairs":
    # from the i-th island of a hidden order every ferry further ahead than one step is cancelled
    p = perm(n)
    es = [(p[i], p[j]) for i in range(n) for j in range(i + 2, n)]
    s = p[0]
elif kind == "cut":
    p = perm(n)
    half = max(1, min(n - 1, A[4]))
    es = [(x, y) for x in p[:-half] for y in p[-half:]] if n > 1 else []
    s = p[0]
elif kind == "shut":
    es = [(s, y) for y in range(1, n + 1) if y != s]
    hole = rng.sample(es, min(len(es), A[4]))
    es = [e for e in es if e not in set(hole)]
else:
    es = edges(n, m, directed=True)
es = es[:60000]
rng.shuffle(es)
print(n, len(es), s)
for a, b in es:
    print(a, b)
