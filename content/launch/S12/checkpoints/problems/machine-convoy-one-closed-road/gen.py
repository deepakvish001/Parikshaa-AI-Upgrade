import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
small = n <= 9
top = 9 if small else 10**6
def pair():
    u, v = rng.sample(range(1, n + 1), 2)
    return u, v
roads = []
label = list(range(1, n + 1))
if kind in ("random", "unit", "dense", "sparse"):
    for i in range(2, n + 1):
        if kind != "sparse" or rng.random() < 0.85:
            roads.append((i, rng.randint(1, i - 1), 1 if kind == "unit" else rng.randint(1, top)))
    m = min(4 * 10**4, n * (3 if kind == "dense" else 2) if not small else rng.randint(n, 2 * n + 2))
    if kind == "sparse":
        m = len(roads) + rng.randint(0, 3)
    while len(roads) < m:
        u, v = pair()
        roads.append((u, v, 1 if kind == "unit" else rng.randint(1, top)))
elif kind in ("ladder", "trap", "long"):
    middle = label[1:-1]
    rng.shuffle(middle)
    chain = [1] + middle + [n]
    step = 2 if small else 10**6 if kind == "long" else 3
    for i in range(n - 1):
        roads.append((chain[i], chain[i + 1], step if small is False else rng.randint(1, 3)))
    if kind == "trap":
        for i in range(0, n - 1, max(1, n // 3) if small else n // 3):
            roads.append((chain[i], n if chain[i] != n else 1, (10 if small else 10**6) - rng.randint(0, 3)))
        roads.append((1, n, 10**6 if not small else 20))
    else:
        roads.append((1, n, 10**6 if not small else rng.randint(5, 30)))
        for i in range(n - 2):
            if rng.random() < (0.5 if small else 0.9):
                roads.append((chain[i], chain[i + 2], rng.randint(step, 3 * step) if step < 10**6 else 10**6))
elif kind == "loop":
    chain = label[:]
    for i in range(n - 1):
        roads.append((chain[i], chain[i + 1], rng.randint(1, 3) if small else 10**6))
    roads.append((1, n, rng.randint(1, 9) if small else 10**6))
    if not small:
        for i in range(1, n - 1, 2):
            roads.append((i, i + 1, 10**6))
elif kind == "double":
    order = label[1:-1]
    rng.shuffle(order)
    chain = [1] + order + [n]
    for i in range(n - 1):
        w = rng.randint(1, top)
        roads.append((chain[i], chain[i + 1], w))
        if not (rng.random() < (0.15 if small else 0.00005)):
            roads.append((chain[i], chain[i + 1], w + rng.randint(0, 3)))
else:
    hub = list(range(2, n))
    for x in hub:
        roads.append((1, x, rng.randint(1, top)))
        roads.append((x, n, rng.randint(1, top)))
    if not roads:
        roads.append((1, n, rng.randint(1, top)))
roads = roads[:4 * 10**4]
rng.shuffle(roads)
print(n, len(roads))
for u, v, w in roads:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v, w)
