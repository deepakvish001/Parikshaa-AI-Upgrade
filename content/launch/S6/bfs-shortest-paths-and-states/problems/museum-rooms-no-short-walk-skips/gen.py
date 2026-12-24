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
if kind == "random":
    m = min(m, n * (n - 1) // 2)
    e = edges(n, m, False, False) if n > 1 else []
elif kind == "tree":
    e = edges(n, n - 1, True, False) if n > 1 else []
else:
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    e = []
    i = 0
    while i < n - 1:
        if kind == "diamonds" and i + 3 < n and rng.random() < 0.6:
            a, b, c, d = order[i:i + 4]
            e += [(a, b), (a, c), (b, d), (c, d)]
            i += 3
        else:
            e.append((order[i], order[i + 1]))
            i += 1
    rng.shuffle(e)
print(n, len(e))
for a, b in e:
    print(a, b)
