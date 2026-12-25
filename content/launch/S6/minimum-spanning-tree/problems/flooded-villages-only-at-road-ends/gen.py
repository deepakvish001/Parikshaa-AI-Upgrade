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


# Args: seed n m conn share top [mode]. share: percent of flooded villages. mode "wetcheap": roads
# between two flooded villages are almost free; "huge": costs near the top, the total passes 32 bits;
# "hub": one flooded village has almost free roads to everyone; "lonely": one flooded village has
# roads only to flooded villages, so the answer is -1
n, m, conn, share = A[1], A[2], A[3], A[4]
if len(A) > 6:
    mode, top = A[6], A[5]
    flags = [1 if rng.randint(1, 100) <= share else 0 for _ in range(n)]
    flags[0], flags[1], flags[2] = 1, 1, 0
    wet = [i + 1 for i in range(n) if flags[i]]
    dry = [i + 1 for i in range(n) if not flags[i]]
    rng.shuffle(dry)
    out = []
    for i in range(1, len(dry)):
        out.append((dry[i], dry[rng.randrange(i)], rng.randint(top // 2, top)))
    for v in wet:
        if mode == "lonely" and v == 1:
            out.append((v, wet[1], rng.randint(1, top)))
        else:
            out.append((v, rng.choice(dry), rng.randint(top // 2, top)))
    while len(out) < m:
        if mode == "wetcheap":
            u, v = rng.sample(wet, 2)
            out.append((u, v, rng.randint(1, 5)))
        elif mode == "hub":
            out.append((1, rng.randint(2, n), rng.randint(1, 5)))
        else:
            u, v = rng.sample(dry, 2)
            out.append((u, v, rng.randint(top // 2, top)))
    if mode == "huge":
        out = [(u, v, top - rng.randrange(10)) for u, v, c in out]
    rng.shuffle(out)
    print(n, len(out))
    print(*flags)
    for r in out:
        print(*r)
    sys.exit()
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
