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


n, m, kind = A[1], A[2], A[3]
# Args: seed n m kind   (m is used by random only)
# kind: random | forward | back | mixed (one long river)
#       detour (a long free way beats a short paid one)
#       cheaper (every island is first seen through a paid channel, a free way comes later)
#       cut (island n cannot be reached even by paying)
#       braid (one river with many random short cuts, answer well above 1)
if kind in ("detour", "cheaper", "cut", "braid"):
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    if kind == "detour":
        e = list(zip(order, order[1:]))
        for _ in range(rng.randint(3, 8)):
            e.append((order[-1 - rng.randrange(3)], order[rng.randrange(3)]))
        e = list(dict.fromkeys(e))
    elif kind == "cheaper":
        mid = order[1:-1]
        e = list(zip([1] + mid, mid))
        e += [(v, 1) for v in mid[1:]]
        e.append((n, mid[-1]))
    elif kind == "cut":
        a, b = order[: n // 2], order[n // 2 :]
        e = list(zip(a, a[1:])) + list(zip(b, b[1:]))
        e = [(x, y) if rng.randint(0, 1) else (y, x) for x, y in e]
    else:
        e = [(y, x) if rng.random() < 0.7 else (x, y) for x, y in zip(order, order[1:])]
        have = set(e)
        for i in rng.sample(range(n - 12), n // 6):
            x, y = order[i], order[i + rng.randint(2, 10)]
            p = (x, y) if rng.random() < 0.5 else (y, x)
            if p not in have:
                have.add(p)
                e.append(p)
    rng.shuffle(e)
elif kind == "random":
    m = min(m, n * (n - 1) // 2)
    e = edges(n, m, False, False) if n > 1 else []
    e = [(a, b) if rng.randint(0, 1) else (b, a) for a, b in e]
else:
    e = [(i, i + 1) for i in range(n - 1, 0, -1)]
    if kind == "back":
        e = [(b, a) for a, b in e]
    if kind == "mixed":
        e = [(a, b) if rng.randint(0, 1) else (b, a) for a, b in e]
print(n, len(e))
for a, b in e:
    print(a, b)
