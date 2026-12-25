import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind, total = A[1], A[2], A[3], A[4]
pairs = [(u, v) for u in range(1, n + 1) for v in range(1, n + 1)]
if kind == "dense":
    roads = list(pairs)
elif kind == "cycle":
    roads = [(i, i % n + 1) for i in range(1, n + 1)] + ([(1, 1)] if n > 1 else [])
elif kind == "deadend":
    roads = [(i, i + 1) for i in range(1, n)] + [(u, u) for u in range(1, n) if rng.random() < 0.5]
elif kind == "sparse":
    roads = rng.sample(pairs, min(len(pairs), n + rng.randint(0, n)))
else:
    roads = [p for p in pairs if rng.random() < 0.6]
rng.shuffle(roads)
dark = set()
if total <= 60:
    moments = [(t, x) for t in range(1, total + 1) for x in range(1, n + 1)]
    dark = set(rng.sample(moments, min(k, len(moments))))
    if k >= 2 and n >= 2:
        t = rng.randint(1, total)
        dark = set(list(dark)[: k - 2])
        a, b = rng.sample(range(1, n + 1), 2)
        dark |= {(t, a), (t, b)}
    if k >= 1 and rng.random() < 0.5:
        dark = set(list(dark)[: k - 1]) | {(total, rng.randint(1, n))}
else:
    while len(dark) < k:
        r = rng.random()
        if r < 0.1:
            t = total - rng.randint(0, 100)
        elif r < 0.2:
            t = rng.randint(1, 100)
        else:
            t = rng.randint(1, total)
        for _ in range(rng.choice([1, 1, 2])):
            if len(dark) < k:
                dark.add((max(1, min(total, t)), rng.randint(1, n)))
dark = list(dark)
rng.shuffle(dark)
print(n, len(roads), len(dark), total)
for r in roads:
    print(*r)
for d in dark:
    print(*d)
