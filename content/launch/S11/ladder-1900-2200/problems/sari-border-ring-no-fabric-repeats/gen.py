import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, fk = A[1], A[2], A[3], A[4]
edges = []
ids = list(range(1, n + 1))
rng.shuffle(ids)
def walk(nodes):
    for i in range(len(nodes)):
        edges.append((nodes[i], nodes[(i + 1) % len(nodes)]))
if kind == "walk":
    seq = [ids[0]]
    for i in range(max(2, m) - 1):
        while True:
            x = ids[rng.randrange(n)]
            if x != seq[-1] and not (i == max(2, m) - 2 and x == seq[0]):
                break
        seq.append(x)
    walk(seq)
elif kind == "flower":
    for j in range((m // 2)):
        other = ids[1 + j % (n - 1)]
        edges.append((ids[0], other))
        edges.append((ids[0], other))
elif kind == "chain":
    for j in range(min(n - 1, m // 2)):
        edges.append((ids[j], ids[j + 1]))
        edges.append((ids[j], ids[j + 1]))
elif kind == "two":
    half = n // 2
    walk(ids[:min(half, m // 2)] if half >= 2 else ids[:2])
    walk(ids[half:half + max(2, min(n - half, m // 2))])
elif kind == "odd":
    walk(ids[:max(2, min(n, m - 1))])
    edges.append((ids[0], ids[1]))
else:
    walk(ids[:max(2, min(n, m))])
m = len(edges)
fab = []
for i, (a, b) in enumerate(edges):
    if fk == "two":
        fab.append(1 + i % 2)
    elif fk == "three":
        fab.append(rng.randint(1, 3))
    elif fk == "many":
        fab.append(rng.randint(1, 40000))
    elif fk == "heavy":
        fab.append(1 if rng.random() < 0.6 else 2 + rng.randrange(3))
    elif fk == "one":
        fab.append(1)
    elif fk == "distinct":
        fab.append(i + 1)
    else:
        fab.append(rng.randint(1, int(fk)))
rows = [(a, b, f) if rng.random() < 0.5 else (b, a, f) for (a, b), f in zip(edges, fab)]
if rng.random() < 0.8 or kind != "flower":
    rng.shuffle(rows)
print(n, m)
for a, b, f in rows:
    print(a, b, f)
