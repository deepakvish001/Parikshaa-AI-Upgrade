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


# Args: seed n m kind. kind: dag, any, chain (x is last); rchain (chain listed backwards, x is first);
# middle (shuffled chain under shuffled names, x in the middle); ladder (two bridges a layer, both before both
# of the next: very many paths); farloop (long chain with x, a small circle apart from it); free (x has no
# rule, the others form one long chain).
n, m, kind = A[1], A[2], A[3]
if kind in ("rchain", "middle", "ladder", "farloop", "free"):
    name = perm(n)
    x = name[0]
    if kind == "rchain":
        es = [(i, i + 1) for i in range(n - 1, 0, -1)]
        x = 1
    elif kind == "middle":
        es = [(name[i], name[i + 1]) for i in range(n - 1)]
        x = name[n // 2]
        rng.shuffle(es)
    elif kind == "ladder":
        es = []
        for i in range(0, n - 3, 2):
            es += [(name[a], name[b]) for a in (i, i + 1) for b in (i + 2, i + 3)]
        x = name[2 * (n // 4)]
        rng.shuffle(es)
    elif kind == "farloop":
        es = [(name[i], name[i + 1]) for i in range(n - 4)]
        es += [(name[n - 3], name[n - 2]), (name[n - 2], name[n - 1]), (name[n - 1], name[n - 3])]
        rng.shuffle(es)
    else:
        es = [(name[i], name[i + 1]) for i in range(1, n - 1)]
        rng.shuffle(es)
    print(n, len(es), x)
    for u, v in es:
        print(u, v)
    sys.exit()
if kind == "chain":
    print(n, n - 1, n)
    for i in range(1, n):
        print(i, i + 1)
else:
    if kind == "dag":
        label = perm(n)
        es = []
        for u, v in edges(n, m):
            a, b = min(u, v), max(u, v)
            es.append((label[a - 1], label[b - 1]))
    else:
        es = edges(n, m, False, True)
    print(n, len(es), rng.randint(1, n))
    for u, v in es:
        print(u, v)
