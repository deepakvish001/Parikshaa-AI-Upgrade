import random
import sys

# Args: seed n m q top kind(rand|line|far|flat|bridge)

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
if kind in ("far", "flat", "bridge"):
    e = []
    if kind == "far":
        # a long line, offers join villages near its two ends
        e = [(i, i + 1, i) for i in range(1, n)]
    elif kind == "flat":
        # every quote costs the same; offers cost that or one less
        e = [(u, v, top) for u, v in edges(n, m, True)]
    else:
        # one very dear road leads to the last village, far from every offer
        e = [(u, v, rng.randint(1, 100)) for u, v in edges(n - 1, m - 1, True)]
        e.append((rng.randint(1, n - 1), n, top))
    print(n, len(e), q)
    for u, v, c in e:
        print(u, v, c)
    for _ in range(q):
        if kind == "far":
            print(rng.randint(1, 50), rng.randint(n - 50, n), rng.randint(1, n))
        elif kind == "flat":
            u, v = rng.sample(range(1, n + 1), 2)
            print(u, v, top - rng.randint(0, 1))
        else:
            u, v = rng.sample(range(1, n), 2)
            print(u, v, rng.randint(1, 200))
    sys.exit()
if kind == "line":
    e = [(i, i + 1) for i in range(1, n)]
else:
    e = edges(n, m, True)
print(n, len(e), q)
for u, v in e:
    print(u, v, rng.randint(max(1, top // 2) if kind == "line" else 1, top))
for _ in range(q):
    u = rng.randint(1, n)
    v = rng.randint(1, n - 1)
    if v >= u:
        v += 1
    print(u, v, rng.randint(1, top))
