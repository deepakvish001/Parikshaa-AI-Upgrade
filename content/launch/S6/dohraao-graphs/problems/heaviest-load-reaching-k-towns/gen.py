import random
import sys

# Args: seed n m q top kind(rand|conn|line|flat|halves|down)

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


n, m, q, top, kind = A[1], A[2], A[3], A[4], A[5]
if kind in ("flat", "halves", "down"):
    half = n // 2
    if kind == "flat":
        # every road has the same limit
        e = [(u, v, top) for u, v in edges(n, m, True)]
    elif kind == "halves":
        # two halves that no road joins; k sits around the size of a half
        e = [(i, i + 1, rng.randint(1, top)) for i in range(1, n) if i != half]
        rng.shuffle(e)
    else:
        # a line whose limits fall steadily
        e = [(i, i + 1, top - i) for i in range(1, n)]
    print(n, len(e), q)
    for u, v, w in e:
        print(u, v, w)
    for _ in range(q):
        if kind == "halves":
            k = rng.choice([half, half + 1])
        else:
            k = rng.choice([n, rng.randint(2, n)])
        print(rng.randint(1, n), k)
    sys.exit()
if kind == "line":
    e = [(i, i + 1) for i in range(1, n)]
else:
    e = edges(n, m, kind == "conn")
print(n, len(e), q)
for u, v in e:
    print(u, v, rng.randint(1, top))
for _ in range(q):
    k = rng.randint(2, n)
    if kind == "line":
        k = rng.randint(n // 2 + 1, n)
    print(rng.randint(1, n), k)
