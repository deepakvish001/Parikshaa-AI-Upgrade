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


n, m, k, kinds, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    m = min(m, n * (n - 1) // 2)
    e = edges(n, m, False, False) if n > 1 else []
    art = [rng.randint(0, kinds) for _ in range(n)]
elif kind == "tree":
    e = edges(n, n - 1, True, False) if n > 1 else []
    art = [rng.randint(0, kinds) if rng.random() < 0.3 else 0 for _ in range(n)]
else:
    e = [(i, i + 1) for i in range(n - 1, 0, -1)]
    art = [0] * n
    for x in range(1, kinds + 1):
        art[n // 2 + x] = x
    art[1] = 1
print(n, len(e), k)
print(*art)
for a, b in e:
    print(a, b)
