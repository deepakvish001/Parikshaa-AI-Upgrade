import random
import sys

# Args: seed n m top kind(rand|conn|line|two|tail|ring|skip)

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


n, m, top, kind = A[1], A[2], A[3], A[4]
if kind in ("tail", "ring", "skip"):
    if kind == "tail":
        # a long line with one triangle at its far end that mends the parity
        e = [(i, i + 1, top) for i in range(1, n)] + [(n - 2, n, top)]
    elif kind == "ring":
        # one even ring: half the towers cannot read at all
        e = [(i, i % n + 1, rng.randint(1, top)) for i in range(1, n + 1)]
    else:
        # light links to the next tower, dear links that skip one
        e = [(i, i + 1, 1) for i in range(1, n)]
        e += [(i, i + 2, top) for i in range(1, n - 1, 3)]
    rng.shuffle(e)
    print(n, len(e))
    for u, v, w in e:
        print(u, v, w)
    sys.exit()
if kind == "line":
    e = [(i, i + 1) for i in range(n - 1, 0, -1)]
elif kind == "two":
    # a bipartite network: even walks reach only one side
    e = [(2 * rng.randint(1, n // 2) - 1, 2 * rng.randint(1, n // 2)) for _ in range(m)]
else:
    e = edges(n, m, kind == "conn")
print(n, len(e))
for u, v in e:
    print(u, v, rng.randint(1, top))
