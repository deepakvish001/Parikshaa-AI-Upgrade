import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
seen = set()
pairs = []


def join(u, v):
    if u != v and (u, v) not in seen and (v, u) not in seen:
        seen.add((u, v))
        pairs.append((u, v))


def loop(people):
    for i in range(len(people)):
        join(people[i - 1], people[i])


shuffle = True
if kind == "cycle":
    loop(list(range(1, n + 1)))
elif kind == "chords":
    loop(list(range(1, n + 1)))
    for _ in range(min(n, 70000 - n) if n > 10 else rng.randint(1, n)):
        join(rng.randint(1, n), rng.randint(1, n))
elif kind == "dense":
    loop(list(range(1, n + 1)))
    for _ in range(3 * n):
        join(rng.randint(1, n), rng.randint(1, n))
elif kind == "complete":
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            join(i, j)
elif kind == "hub":
    for i in range(2, n, 2):
        join(1, i)
        join(1, i + 1)
        join(i, i + 1)
    if n % 2 == 0:
        join(1, n)
        join(2, n)
elif kind == "corehubs":
    loop([1, 2, 3])
    start, turn = 4, 0
    while start <= n:
        size = min(n - start + 1, max(2, (n - 3) // 3))
        if n - start - size + 1 < 2:
            size = n - start + 1
        group = list(range(start, start + size))
        hub = 1 + turn % 3
        if size == 1:
            join(hub, start)
            join(1 + (turn + 1) % 3, start)
        else:
            loop([hub] + group)
        start += size
        turn += 1
    shuffle = False
elif kind == "ladder":
    for i in range(1, n):
        join(i, i + 1)
    join(3, 1)
    for i in range(4, n + 1):
        join(i, i - 3)
    join(n, n - 2)
    shuffle = False
else:
    half = n // 2
    loop(list(range(1, half + 1)))
    loop(list(range(half + 1, n + 1)))
    join(1, half + 1)
degree = [0] * (n + 1)
for u, v in pairs:
    degree[u] += 1
    degree[v] += 1
for u in range(1, n + 1):
    while degree[u] < 2:
        v = rng.randint(1, n)
        if v != u and (u, v) not in seen and (v, u) not in seen:
            join(u, v)
            degree[u] += 1
            degree[v] += 1
if shuffle:
    label = perm(n)
    pairs = [(label[u - 1], label[v - 1]) for u, v in pairs]
    rng.shuffle(pairs)
print(n, len(pairs))
for u, v in pairs:
    print(u, v)
