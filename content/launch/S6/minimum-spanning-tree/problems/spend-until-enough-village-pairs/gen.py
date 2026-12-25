import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n m connected pct maxcost, or: seed mode (money|exact|ties|deep|skipped|short)
if isinstance(A[1], str):
    mode, n, rows = A[1], 40000, []
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    if mode == "money":  # every road is needed, the money passes 32 bits
        rows = [(lab[i], lab[i + 1], rng.randint(900000, 10**6)) for i in range(n - 1)]
        P = n * (n - 1) // 2
        rng.shuffle(rows)
    elif mode == "exact":  # P is reached exactly by the last road inside the halves
        h = 20000
        rows = [(lab[0], lab[i], 1) for i in range(1, h)]
        rows += [(lab[h], lab[h + i], 2) for i in range(1, h)]
        rows += [(lab[0], lab[h], 1000)]
        P = h * (h - 1)
        rng.shuffle(rows)
    elif mode == "ties":  # one cost only, so the order of numbers decides
        for i in range(1, n):
            rows.append((lab[i], lab[rng.randint(max(0, i - 3), i - 1) if i % 100 else rng.randrange(i)], 5))
        rng.shuffle(rows)
        P = n * (n - 1) // 7
    elif mode == "deep":  # one long chain, then many skipped roads at its far end
        h = 20000
        rows = [(i, i + 1, 1) for i in range(1, h)]
        rows += [(1, 2, 2)] * (40000 - len(rows))
        P = n * (n - 1) // 2
    elif mode == "skipped":  # a dense cheap block, almost all of it skipped
        for u in range(280):
            for v in range(u + 1, 280):
                rows.append((lab[u], lab[v], rng.randint(1, 9)))
        rows += [(lab[i - 1], lab[i], 1000) for i in range(280, 1000)]
        n_used = 1000
        P = n_used * (n_used - 1) // 2
        rng.shuffle(rows)
    else:  # short: one pair more than the two parts can give
        h = 20000
        rows = [(lab[i], lab[rng.randrange(i)], rng.randint(1, 50)) for i in range(1, h)]
        rows += [(lab[h + i], lab[h + rng.randrange(i)], rng.randint(1, 50)) for i in range(1, h)]
        P = h * (h - 1) + 1
        rng.shuffle(rows)
    print(n, len(rows), P)
    for row in rows:
        print(*row)
    sys.exit()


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


n, m, conn, pct = A[1], A[2], A[3], A[4]
es = edges(n, m, conn == 1)
top = n * (n - 1) // 2
print(n, len(es), max(1, min(10**9, top * pct // 100)))
for u, v in es:
    print(u, v, rng.randint(1, A[5]))
