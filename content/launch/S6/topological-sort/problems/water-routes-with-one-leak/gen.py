import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
es = {}
if kind == "diamonds":
    at = 1
    pairs = []
    while at + 3 <= n:
        pairs += [(at, at + 1), (at, at + 2), (at + 1, at + 3), (at + 2, at + 3)]
        at += 3
    while at < n:
        pairs.append((at, at + 1))
        at += 1
    for p in pairs:
        es[p] = 1 if rng.random() < 0.0002 else 0
else:
    order = list(range(2, n))
    rng.shuffle(order)
    order = [1] + order + [n]
    if rng.random() < 0.5:
        for i in range(n - 1):
            es[(order[i], order[i + 1])] = 1 if rng.random() < 0.05 else 0
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es[(order[i], order[j])] = rng.randint(0, 1)
    if n > 3 and rng.random() < 0.7:
        a = order[rng.randrange(1, n - 1)]
        es = {(u, v): w for (u, v), w in es.items() if v != a}
items = [(u, v, w) for (u, v), w in es.items()]
rng.shuffle(items)
print(n, len(items))
for u, v, w in items:
    print(u, v, w)
