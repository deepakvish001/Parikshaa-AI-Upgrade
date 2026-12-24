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


n, m, k, b, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "line":
    lanes = [(i + 1, i) for i in range(n - 1, 0, -1)]
    shops = [i for i in range(1, n + 1) if i % (b - 1) == 0]
else:
    if kind == "tree":
        lanes = edges(n, n - 1, True, False) if n > 1 else []
    else:
        m = min(m, n * (n - 1) // 2)
        lanes = edges(n, m, False, False) if n > 1 else []
    shops = rng.sample(range(1, n + 1), min(k, n))
print(n, len(lanes), len(shops), b)
print(*shops)
for x, y in lanes:
    print(x, y)
