import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, z, k, top, kind = A[1], A[2], A[3], A[4], A[5]
rocks = []
if kind == "walls":
    cuts = sorted(rng.sample(range(top + 1), 2 * z))
    rocks = [(cuts[2 * i], cuts[2 * i + 1]) for i in range(z)]
elif kind == "comb":
    size = top // (z + 1)
    for i in range(z):
        x = i * size + 1
        rocks.append((x, x + size - 1 - (i % 2)))
elif kind == "touch":
    cuts = sorted(rng.sample(range(top + 1), z + 1))
    rocks = [(cuts[i], cuts[i + 1]) for i in range(z) if rng.random() < 0.7]
elif kind == "long":
    rocks = [(top // 10, top - top // 10)]
else:
    width = max(1, top // (3 * z + 1)) if z else 1
    cuts = sorted(rng.sample(range(top + 1), z))
    last = 0
    for x in cuts:
        x = max(x, last)
        y = min(top, x + rng.randint(1, width))
        if x < y:
            rocks.append((x, y))
            last = y
posts = set([0, top])
tries = 0
while len(posts) < n and tries < 40 * n:
    tries += 1
    p = rng.randint(0, top)
    if kind == "comb" and rocks:
        p = rng.choice(rocks)[rng.randrange(2)]
    lo, hi = 0, len(rocks)
    while lo < hi:
        m = (lo + hi) // 2
        if rocks[m][1] <= p:
            lo = m + 1
        else:
            hi = m
    if lo == len(rocks) or rocks[lo][0] >= p:
        posts.add(p)
posts = sorted(posts)
print(len(posts), len(rocks), k)
print(*posts)
for x, y in rocks:
    print(x, y)
