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


n, kind = A[1], A[2]
L = rng.randint(1, 6)
es = []
bay = [rng.randint(0, 1) for _ in range(n)]
patrol = None
if kind in ("rand", "nobay", "allbay"):
    es = edges(n, rng.randint(n - 1, 2 * n), connected=True)
    if kind == "nobay":
        bay = [0] * n
    if kind == "allbay":
        bay = [1] * n
    patrol = [rng.randint(1, n) for _ in range(L)]
elif kind == "sparse":
    es = edges(n, max(0, n - 2))
    patrol = [rng.randint(1, n) for _ in range(L)]
elif kind == "line":
    es = [(i, i + 1) for i in range(1, n)]
    L = rng.randint(2, 7)
    patrol = [rng.randint(2, max(2, n)) if n > 1 else 1 for _ in range(L)]
elif kind == "big":
    es = edges(n, 2000, connected=True)
    L = 100
    patrol = [rng.randint(2, n) for _ in range(L)]
    bay = [1 if rng.random() < 0.1 else 0 for _ in range(n)]
elif kind == "longline":
    es = [(i, i + 1) for i in range(1, n)]
    L = 100
    patrol = [rng.randint(2, n) for _ in range(L)]
    bay = [1] * n
else:  # the target is cut off: nothing can reach it
    es = edges(n - 1, 2000, connected=True)
    L = 100
    patrol = [rng.randint(2, n) for _ in range(L)]
    bay = [1 if kind == "cutbay" else 0 for _ in range(n)]
if n > 1 and patrol[0] == 1 and rng.random() < 0.9:
    patrol[0] = rng.randint(2, n)
print(n, len(es), len(patrol))
print(*bay)
for u, v in es:
    print(u, v)
print(*patrol)
