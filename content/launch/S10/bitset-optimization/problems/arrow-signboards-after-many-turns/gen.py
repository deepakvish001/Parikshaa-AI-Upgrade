import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = A[3]
big = 10**18
es = []
starts = []
if kind == "cycles":
    lengths = []
    used = 1
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43):
        if used + p > n:
            break
        first = used + 1
        es.append((1, first))
        for i in range(p):
            es.append((first + i, first + (i + 1) % p))
        used += p
        lengths.append(p)
    starts = [1]
elif kind == "layers":
    parts = rng.randint(2, 4)
    groups = [[v for v in range(1, n + 1) if v % parts == r] for r in range(parts)]
    for r in range(parts):
        for u in groups[r]:
            for v in groups[(r + 1) % parts]:
                if len(es) < 30000 and rng.random() < 0.9:
                    es.append((u, v))
elif kind == "ring":
    es = [(i, i % n + 1) for i in range(1, n + 1)]
    if n > 3:
        es.append((n - 1, 1))
elif kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
    es.append((n, n))
    starts = [1]
elif kind == "dag":
    es = [(i, i + 1) for i in range(1, n)]
    es += [(1, 3)] if n > 2 else []
else:
    total = n * n
    if kind == "dense":
        m = min(30000, total * 2 // 3)
    elif kind == "sparse":
        m = min(total, n + rng.randint(0, 2))
    else:
        m = rng.randint(0, min(total, 2 * n))
    seen = set()
    while len(seen) < m:
        seen.add((rng.randint(1, n), rng.randint(1, n)))
    es = sorted(seen)
rng.shuffle(es)
print(n, len(es), q)
for u, v in es:
    print(u, v)
for j in range(q):
    s = rng.choice(starts) if starts else rng.randint(1, n)
    roll = rng.random()
    if roll < 0.2:
        k = rng.randint(0, 6)
    elif roll < 0.4:
        k = rng.randint(0, 3 * n)
    elif roll < 0.55:
        k = big - rng.randint(0, 50)
    else:
        k = rng.randint(10**15, big)
    print(s, k)
