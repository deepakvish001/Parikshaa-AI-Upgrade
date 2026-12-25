import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
# Args: seed n m kind. kind: random, diamonds, rev (diamonds with shuffled gate numbers), noise (unreachable
# gates feed the diamonds), deep (one long chain with skips), leaky (diamonds with many leaky canals).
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
elif kind in ("rev", "noise", "leaky", "deep"):
    mid = list(range(2, n))
    if kind != "leaky":
        rng.shuffle(mid)
    spare = []
    if kind == "noise":
        cut = len(mid) // 4
        spare, mid = mid[:cut], mid[cut:]
    ids = [1] + mid + [n]
    k = len(ids)
    pairs = []
    if kind == "deep":
        pairs = [(i, i + 1) for i in range(k - 1)]
        pairs += [(i, i + 2) for i in sorted(rng.sample(range(k - 2), min(m - len(pairs), k - 2)))]
    else:
        at = 0
        while at + 3 < k:
            pairs += [(at, at + 1), (at, at + 2), (at + 1, at + 3), (at + 2, at + 3)]
            at += 3
        while at < k - 1:
            pairs.append((at, at + 1))
            at += 1
    rate = 0.2 if kind == "leaky" else 0.0002
    for i, j in pairs:
        es[(ids[i], ids[j])] = 1 if rng.random() < rate else 0
    for g in spare:
        es[(g, ids[rng.randrange(1, k)])] = 0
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
