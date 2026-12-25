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


kind = A[1]
n = A[2]
m = A[3]
top = A[4]
if kind in ("random", "flat", "steep", "tight", "full", "big", "cut"):
    e = edges(n, m, kind != "cut" and m >= n - 1)
    h = [rng.randint(0, 0 if kind == "flat" else top) for _ in range(n)]
    lt = max(1, top // 3) if kind == "steep" else max(1, top)
    if kind == "steep":
        lt = max(1, top // 8)
    rows = [(u, v, rng.randint(1, lt)) for u, v in e]
    c = rng.randint(0, 3 * top) if kind != "tight" else rng.randint(0, max(1, top // 2))
    if kind in ("full", "big"):
        c = 2 * 10**9
elif kind == "line":
    # one long line towards the market, listed from the far end
    h = [rng.randint(0, 5) for _ in range(n)]
    rows = [(i, i + 1, rng.randint(6, 9)) for i in range(1, n)]
    c = 2 * 10**9
elif kind == "climb":
    # charge needed grows past 2^31 is impossible, stays just inside the battery
    h = [i * top for i in range(n)]
    rows = [(i, i + 1, 1000) for i in range(1, n)]
    c = (n - 1) * (top + 1000) - rng.randint(0, 1)
elif kind == "dips":
    # every second village is high: rolling down fills the battery
    h = [top if i % 2 else 0 for i in range(n)]
    rows = [(i, i + 1, rng.randint(1, 9)) for i in range(1, n)]
    rows += [(rng.randint(1, n // 2), rng.randint(n // 2 + 1, n), rng.randint(top // 2, top)) for _ in range(n // 4)]
    c = top + rng.randint(5, 30)
else:
    # a hub: a high village next to the market, a long cheap way round
    h = [0] * n
    h[0] = top
    rows = [(1, n, top + 3)]
    rows += [(1, i, rng.randint(1, 5)) for i in range(2, n)]
    rows += [(i, n, rng.randint(top, 2 * top)) for i in range(2, n)]
    rows = rows[:30000]
    c = 3 * top
print(n, len(rows), min(c, 2 * 10**9))
print(*h)
for r in rows:
    print(*r)
