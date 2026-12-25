import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
edges = []
def add(a, b):
    edges.append((a, b))
if kind in ("random", "dense"):
    most = n * (n - 1) // 2
    m = min(most, 60000, rng.randint(1, max(1, (3 if kind == "random" else 8) * n // 2)))
    seen = set()
    while len(seen) < m:
        a, b = rng.randint(1, n), rng.randint(1, n)
        if a != b:
            seen.add((min(a, b), max(a, b)))
    edges = sorted(seen)
elif kind in ("rings", "oddring", "evenrings"):
    v = 1
    spoiled = False
    while v + 3 <= n + 1:
        size = rng.randint(3, 6) if n <= 100 else rng.choice([4, 6, 8, 10])
        if kind == "rings" and n <= 100:
            size = rng.randint(3, 5)
        if v + size - 1 > n:
            break
        if kind == "evenrings":
            size -= size % 2
            size = max(size, 4)
            if v + size - 1 > n:
                break
        for i in range(size):
            add(v + i, v + (i + 1) % size)
        v += size
    if kind == "oddring" and v + 2 <= n:
        add(v, v + 1)
        add(v + 1, v + 2)
        add(v + 2, v)
    if kind == "oddring" and not edges:
        add(1, 2)
        add(2, 3)
        add(3, 1)
elif kind == "onering":
    for i in range(1, n + 1):
        add(i, i % n + 1)
elif kind == "flower":
    # triangles that share enclosure n
    for i in range(1, n - 1, 2):
        add(n, i)
        add(i, i + 1)
        add(i + 1, n)
elif kind == "bigflower":
    for i in range(1, min(n - 1, 39999), 2):
        add(n, i)
        add(i, i + 1)
        add(i + 1, n)
elif kind == "eight":
    # two rings that share one enclosure, odd number of walkways in all
    a = max(3, n // 2)
    b = max(4, n - a + 1)
    if (a + b) % 2 == 0:
        b -= 1
    first = list(range(1, a + 1))
    second = [a] + list(range(a + 1, a + b))
    n = a + b - 1
    for ring in (first, second):
        for i in range(len(ring)):
            add(ring[i], ring[(i + 1) % len(ring)])
elif kind == "star":
    for i in range(1, n):
        add(n, i)
elif kind == "path":
    for i in range(1, n):
        add(i, i + 1)
elif kind == "complete":
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            add(i, j)
else:
    for i in range(2, n + 1):
        add(rng.randint(1, i - 1), i)
if not edges:
    add(1, 2)
if kind != "eight" or A[0] % 2 == 0:
    label = list(range(1, n + 1))
    rng.shuffle(label)
    edges = [(label[a - 1], label[b - 1]) for a, b in edges]
    rng.shuffle(edges)
print(n, len(edges))
for a, b in edges:
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
