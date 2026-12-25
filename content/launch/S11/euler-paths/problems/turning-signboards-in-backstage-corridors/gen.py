import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
def closed(walk):
    return [(walk[i], walk[(i + 1) % len(walk)]) for i in range(len(walk))]
names = [1] + rng.sample(range(2, n + 1), n - 1)
edges = []
ordered = kind in ("line", "lineloops", "startloops")
if kind == "cycle":
    edges = closed(names)
    while len(edges) < m:
        edges += [(names[0], names[0])]
elif kind == "star":
    for v in names[1:]:
        edges += [(1, v), (v, 1)]
    while len(edges) < m:
        v = rng.choice(names)
        edges.append((v, v))
elif kind == "dense" or kind == "random":
    edges = closed(names)
    while len(edges) < m:
        size = rng.randint(1, min(m - len(edges), 6 if kind == "random" else 3))
        edges += closed([rng.choice(names) for _ in range(size)])
    rng.shuffle(edges)
else:
    length = n
    for i in range(length - 1):
        edges.append((i + 2, i + 1))
    for i in range(length - 1):
        edges.append((i + 1, i + 2))
    spot = 1 if kind == "startloops" else n
    while len(edges) < m:
        v = spot if kind != "line" else rng.randint(1, n)
        edges.append((v, v))
if not edges:
    edges = [(1, 1)]
while len(edges) < m:
    edges.append((1, 1))
m = len(edges)
print(n, m, q)
for u, v in edges:
    print(u, v)
times = []
for _ in range(q):
    r = rng.randrange(5)
    if r == 0:
        times.append(rng.randint(1, 2 * m))
    elif r == 1:
        times.append(rng.randint(1, 10 ** 18))
    elif r == 2:
        times.append(rng.randint(1, max(1, n * m)))
    elif r == 3:
        times.append(rng.randint(1, 4 * m))
    else:
        times.append(10 ** 18 - rng.randint(0, 2 * m))
print(*times)
