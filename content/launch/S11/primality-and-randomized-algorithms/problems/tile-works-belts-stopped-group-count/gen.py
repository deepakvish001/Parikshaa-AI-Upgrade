import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
belts = []
if kind == "ring":
    belts = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "path":
    belts = [(i, i + 1) for i in range(1, n)]
elif kind == "star":
    belts = [(1, i) for i in range(2, n + 1)]
elif kind == "ladder":
    belts = [(i, i + 1) for i in range(1, n)] + [(i, i + 2) for i in range(1, n - 1)]
elif kind == "pairs":
    belts = [(i, i + 1) for i in range(1, n)] * 2
else:
    belts = [(rng.randint(max(1, i - (3 if kind == "deep" else i)), i - 1), i) for i in range(2, n + 1)]
belts = belts[:m]
while len(belts) < max(m, 1):
    if kind == "loops":
        u = rng.randint(1, n)
        belts.append((u, u))
    else:
        u = rng.randint(1, n)
        v = rng.randint(1, n)
        belts.append((u, v))
rng.shuffle(belts)
m = len(belts)
touch = [[] for _ in range(n + 1)]
for i, (u, v) in enumerate(belts):
    touch[u].append(i + 1)
    if u != v:
        touch[v].append(i + 1)
budget = 40000
queries = []
for _ in range(q):
    top = min(50, m, budget - (q - len(queries) - 1))
    if top < 1:
        break
    roll = rng.random()
    chosen = set()
    if roll < 0.6 and m > 1 and n > 1:
        # all belts of one or two machines, sometimes one short
        u = rng.randint(1, n)
        chosen = set(touch[u])
        if roll < 0.35:
            chosen |= set(touch[rng.randint(1, n)])
        if roll < 0.1 and chosen:
            chosen.pop()
    want = rng.randint(1, min(top, rng.choice([1, 2, 3, 8, 50])))
    if not chosen or len(chosen) > top:
        chosen = set(rng.sample(range(1, m + 1), want))
    elif rng.random() < 0.3:
        while len(chosen) < min(top, len(chosen) + 2):
            chosen.add(rng.randint(1, m))
            if rng.random() < 0.5:
                break
    chosen = sorted(chosen)[:top]
    rng.shuffle(chosen)
    budget -= len(chosen)
    queries.append(chosen)
print(n, m, len(queries))
for u, v in belts:
    print(u, v)
for s in queries:
    print(len(s), *s)
