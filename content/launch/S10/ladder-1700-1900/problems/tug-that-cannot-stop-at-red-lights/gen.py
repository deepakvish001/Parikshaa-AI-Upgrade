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


kind, n = A[1], A[2]
es = []
p = [rng.choice([0, 0, 2, 3, 4, 5, 6]) for _ in range(n)]
bay = [1 if rng.random() < 0.15 else 0 for _ in range(n)]
if kind == "line":
    es = [(i, i + 1) for i in range(1, n)]
    p = [rng.choice([0, 3, 4, 5]) if rng.random() < 0.3 else 0 for _ in range(n)]
    bay = [1 if p[i] == 0 and rng.random() < 0.5 else 0 for i in range(n)]
    for i in range(n):
        if p[i]:
            if i:
                bay[i - 1] = 1
elif kind == "cycles":
    es = [(i, i + 1) for i in range(1, n)]
    p = [0] * n
    bay = [0] * n
    for i in range(1, n - 1):
        if rng.random() < 0.2:
            p[i] = rng.choice([2, 3, 4, 5, 6])
    a = 1
    for s in range(min(n - 1, 4)):
        k = rng.randint(1, max(1, n - 2))
        if k + 2 <= n:
            es.append((k, k + 2))
elif kind == "cut":
    es = [(i, i + 1) for i in range(1, n - 1)]
elif kind == "nobay":
    es = edges(n, min(20000, n + rng.randint(0, n // 2)), True)
    bay = [0] * n
else:
    es = edges(n, min(20000, rng.randint(n - 1, n + n // 2)), rng.random() < 0.85)
p[0] = p[0] if p[0] != 1 else 0
es = es[:20000]
name = [1] + rng.sample(range(2, n), n - 2) + [n]
p2, b2 = [0] * n, [0] * n
for i in range(n):
    p2[name[i] - 1], b2[name[i] - 1] = p[i], bay[i]
print(n, len(es))
print(*p2)
print(*b2)
for u, v in es:
    print(name[u - 1], name[v - 1])
