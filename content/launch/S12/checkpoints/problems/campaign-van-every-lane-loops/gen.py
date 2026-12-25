import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = A[3]
edges = []
count = 1


def length():
    if kind == "unit":
        return 1
    if kind == "heavy":
        return top if rng.random() < 0.3 else rng.randrange(1, 4)
    return rng.randrange(1, top + 1)


def pendant(at):
    global count
    count += 1
    edges.append((at, count, length()))


def loop(at, size):
    global count
    prev = at
    for _ in range(size - 1):
        count += 1
        edges.append((prev, count, length()))
        prev = count
    edges.append((prev, at, length()))


if kind == "tree":
    while count < n:
        pendant(rng.randrange(1, count + 1))
elif kind == "path":
    while count < n:
        pendant(count)
elif kind == "star":
    while count < n:
        pendant(1)
elif kind == "ring":
    if n >= 3:
        loop(1, n)
    else:
        while count < n:
            pendant(count)
elif kind == "ringpend":
    if n >= 4:
        loop(1, max(3, n // 2))
    ring = count
    while count < n:
        pendant(rng.randrange(1, ring + 1))
elif kind == "chain":
    while count + 2 <= n:
        loop(count, 3)
    while count < n:
        pendant(count)
elif kind == "squares":
    while count + 3 <= n:
        loop(count - 1 if count > 1 else 1, 4)
    while count < n:
        pendant(count)
elif kind == "flower":
    while count + 2 <= n:
        loop(1, 3)
    while count < n:
        pendant(1)
else:
    while count < n:
        at = rng.randrange(1, count + 1) if rng.random() < 0.6 else count
        room = n - count
        if room >= 2 and rng.random() < 0.65:
            loop(at, rng.randrange(3, min(room + 1, 8) + 1))
        else:
            pendant(at)
name = list(range(1, n + 1))
rng.shuffle(name)
rng.shuffle(edges)
print(n, len(edges))
for u, v, w in edges:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u - 1], name[v - 1], w)
