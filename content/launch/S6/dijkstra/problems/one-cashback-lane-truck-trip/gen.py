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


# Args: seed then the sizes read below; kind (A[4]) may also be one of
#   lanes: a long line and the most lanes, one search per lane is too slow
#   big: a long line of largest tolls with tiny cashbacks, the cost passes 32 bits
#   rich: cashbacks far above every toll, the answer is well below zero
#   bridge: two lines with no highway between them, only a lane joins them
if A[4] in ('lanes', 'big', 'rich', 'bridge'):
    n, m, kind = A[1], A[2], A[4]
    q = A[3]
    es = [(i, i + 1, 10**6 if kind == "big" else rng.randint(1, 1000)) for i in range(1, n)]
    if kind == "bridge":
        del es[n // 2 - 1]
    lanes = []
    for _ in range(q):
        a, b = rng.sample(range(1, n + 1), 2)
        c = rng.randint(10**8, 10**9) if kind == "rich" else rng.randint(1, 1000)
        lanes.append((a, b, c))
    rng.shuffle(es)
    print(n, len(es), q)
    for e in es + lanes:
        print(*e)
    sys.exit()


n, m, q, kind, top, pay = A[1], A[2], A[3], A[4], A[5], A[6]
if kind == "path":
    es = [(i, i + 1) for i in range(n - 1, 0, -1)]
else:
    es = edges(n, m, False, True)
    if kind == "joined":
        es += [(i, i + 1) for i in range(1, n) if rng.random() < 0.7]
        es = es[-m:]
        rng.shuffle(es)
print(n, len(es), q)
for u, v in es:
    print(u, v, rng.randint(1, top))
for _ in range(q):
    a, b = rng.sample(range(1, n + 1), 2)
    print(a, b, rng.randint(1, pay))
