import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def shape(n, kind, cap):
    E = []
    if kind in ("path", "dpath", "cycle", "same"):
        E = [(i, i + 1) for i in range(1, n)]
        if kind == "dpath":
            for i in rng.sample(range(1, n), min(max(n // 3, 1), n - 1, cap - (n - 1))) if n > 1 else []:
                E.append((i + 1, i))
        if kind == "cycle" and n > 2:
            E.append((n, 1))
    elif kind == "star":
        E = [(1, i) for i in range(2, n + 1)]
    elif kind == "tree":
        E = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    elif kind == "rings":
        nxt = 2
        while nxt <= n:
            size = min(rng.randint(1, 4), n - nxt + 1)
            root = rng.randint(max(1, nxt - 3), nxt - 1)
            ring = [root] + list(range(nxt, nxt + size))
            nxt += size
            E += list(zip(ring, ring[1:]))
            if size > 1 or rng.random() < 0.4:
                E.append((ring[-1], root))
    elif kind == "sparse":
        E = [(rng.randint(max(1, i - 4), i - 1), i) for i in range(2, n + 1)]
        for _ in range(n // 4 + 1):
            if n > 1:
                u = rng.randint(1, n - 1)
                E.append((u, min(n, u + rng.randint(1, 6))))
    else:
        if n > 1:
            for _ in range(rng.randint(0, min(cap, n + n // 2))):
                E.append(tuple(rng.sample(range(1, n + 1), 2)))
    E = E[:cap]
    name = list(range(1, n + 1))
    rng.shuffle(name)
    ends = (name[0], name[n - 1])
    E = [(name[u - 1], name[v - 1]) for u, v in E]
    E = [(v, u) if rng.random() < 0.5 else (u, v) for u, v in E]
    rng.shuffle(E)
    return E, ends
def late(n, kind):
    name = list(range(1, n + 1))
    rng.shuffle(name)
    E = [(name[i], name[i + 1]) for i in range(n - 1)]
    q = min(30000, n - 1)
    plan = [(name[i], name[i + 1]) for i in range(q)]
    k = n - 1 - q
    if kind == "never":
        k = max(0, n - 2 - q)
        if n - 1 == q:
            plan[-1] = plan[0]
            k = 0
    if kind == "again":
        plan = [(name[0], name[n // 2])] * q
        k = 0
    rng.shuffle(E)
    return E, plan, k
if kind in ("late", "never", "again"):
    E, plan, k = late(n, kind)
else:
    E, ends = shape(n, "sparse" if kind in ("any", "zero") else kind, 40000)
    q = rng.randint(0, 8) if n <= 20 else 30000
    plan = [tuple(rng.sample(range(1, n + 1), 2)) for _ in range(q)] if n > 1 else []
    k = rng.randint(0, max(1, n // 2))
    if kind == "zero":
        k = 0
    if n > 20 and kind in ("path", "dpath", "tree", "star"):
        k = rng.choice((0, 1, n // 50))
print(n, len(E), len(plan), k)
for u, v in E + plan:
    print(u, v)
