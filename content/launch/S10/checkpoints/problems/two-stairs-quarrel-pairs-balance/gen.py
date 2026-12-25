import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
pairs = []
def star(first, size):
    for v in range(first + 1, first + size):
        pairs.append((first, v))
at = 1
if kind == "lonely":
    pass
elif kind == "one_star":
    star(1, rng.randint(1, n))
elif kind == "greedy_trap":
    pattern = [5, 5, 4, 4, 4]
    i = 0
    while at + pattern[i % 5] - 1 <= n and (n > 100 or i < 5):
        star(at, pattern[i % 5])
        at += pattern[i % 5]
        i += 1
elif kind == "stars":
    while at <= n:
        size = min(rng.randint(1, max(2, min(n // 3, 300))), n - at + 1)
        star(at, size)
        at += size
elif kind == "twins":
    size = rng.randint(3, 7)
    while at + size - 1 <= n:
        star(at, size)
        at += size
elif kind == "paths":
    while at <= n:
        size = min(rng.randint(1, 6), n - at + 1)
        pairs.extend((v, v + 1) for v in range(at, at + size - 1))
        at += size
else:
    half = list(range(1, n + 1))
    colour = {v: rng.randint(0, 1) for v in half}
    if n <= 100:
        for u in half:
            for v in half:
                if u < v and colour[u] != colour[v] and rng.random() < 0.12:
                    pairs.append((u, v))
    else:
        for v in range(2, n + 1):
            u = rng.randint(max(1, v - 4), v - 1)
            if rng.random() < 0.7 and colour[u] != colour[v]:
                pairs.append((u, v))
if kind == "odd" and n >= 3:
    a, b, c = rng.sample(range(1, n + 1), 3)
    have = {frozenset(p) for p in pairs}
    for p in ((a, b), (b, c), (c, a)):
        if frozenset(p) not in have:
            pairs.append(p)
pairs = pairs[:60000]
name = list(range(1, n + 1))
rng.shuffle(name)
rng.shuffle(pairs)
print(n, len(pairs))
for u, v in pairs:
    print(name[u - 1], name[v - 1])
