import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
pairs = []
seen = set()


def add(u, v):
    if u != v and (min(u, v), max(u, v)) not in seen and len(pairs) < 50000:
        seen.add((min(u, v), max(u, v)))
        pairs.append((u, v))


if kind == "match":
    order = list(range(1, n + 1))
    for i in range(n - 1, 0, -2):
        add(order[i], order[i - 1])
elif kind == "dense":
    k = min(n, 300)
    for i in range(1, k + 1):
        for j in range(i + 1, k + 1):
            add(i, j)
elif kind == "star":
    for i in range(2, n + 1):
        add(1, i)
    for _ in range(n):
        add(rng.randint(2, n), rng.randint(2, n))
elif kind == "path":
    for i in range(1, n):
        add(i, i + 1)
elif kind == "empty":
    pass
else:
    most = n * (n - 1) // 2
    m = min(most, 50000 if n > 1000 else rng.randint(0, most))
    while len(pairs) < m:
        add(rng.randint(1, n), rng.randint(1, n))
rng.shuffle(pairs)
deg = [0] * (n + 1)
for u, v in pairs:
    deg[u] += 1
    deg[v] += 1
a, b = [], []
style = rng.choice(["split", "one-sided", "tight"])
for i in range(1, n + 1):
    need = max(0, deg[i] - 1)
    if kind in ("match", "dense") or style == "split":
        x = need // 2 if kind == "dense" else rng.randint(0, need)
    elif style == "one-sided":
        x = rng.choice([0, need])
    else:
        x = 0 if i % 2 else need
    y = need - x
    if style == "one-sided" and n < 20 and rng.random() < 0.2:
        y = min(n, y + 1)
    a.append(x)
    b.append(y)
print(n, len(pairs))
print(*a)
print(*b)
for u, v in pairs:
    print(u, v)
