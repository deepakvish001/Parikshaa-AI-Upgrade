import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, m, kind = A
E = []


def colour():
    return rng.choice("RW")


def loop(nodes):
    for i in range(len(nodes)):
        E.append((nodes[i], nodes[(i + 1) % len(nodes)], "RW"[i % 2]))


if kind == "random":
    for _ in range(m):
        a, b = rng.sample(range(1, n + 1), 2)
        E.append((a, b, colour()))
elif kind == "loops":
    while len(E) + 2 <= m:
        size = min(rng.choice([2, 4, 4, 6]), m - len(E))
        size -= size % 2
        walk = [rng.randint(1, n)]
        while len(walk) < size:
            x = rng.randint(1, n)
            if x != walk[-1] and (len(walk) < size - 1 or x != walk[0]):
                walk.append(x)
            elif n == 2:
                walk = [1, 2] * (size // 2)
        loop(walk)
elif kind == "loopsplus":
    for i in range(2, n - 1, 2):
        if len(E) + 4 <= m:
            loop([1, i, i + 1, i])
    while len(E) < m and len(E) < 12 + m // 2:
        a, b = rng.sample(range(1, n + 1), 2)
        E.append((a, b, colour()))
elif kind == "mono":
    for _ in range(m):
        a, b = rng.sample(range(1, n + 1), 2)
        E.append((a, b, "R"))
elif kind == "flower":
    for i in range(m // 2):
        x = 2 + i % (n - 1)
        E += [(1, x, "R"), (x, 1, "W")]
elif kind == "petals":
    i = 2
    while i + 2 <= n and len(E) + 4 <= m:
        loop([1, i, i + 1, i + 2])
        i += 3
elif kind == "chain":
    i = 1
    while i + 3 <= n and len(E) + 4 <= m:
        loop([i, i + 1, i + 3, i + 2])
        i += 3
elif kind == "tail":
    i = 2
    while i + 2 <= n - 2 and len(E) + 6 <= m:
        loop([1, i, i + 1, i + 2])
        i += 3
    E += [(n - 1, 1, "R"), (1, n, "W")]
elif kind == "star":
    for i in range(2, n + 1):
        E.append((1, i, "R" if i % 3 else "W"))
if not E:
    E = [(1, 2, "R")]
rng.shuffle(E)
E = E[:50000]
print(n, len(E))
for a, b, c in E:
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b, c)
