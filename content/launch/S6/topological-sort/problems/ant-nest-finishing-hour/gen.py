import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()
if kind in ("path", "back", "ring"):
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
    if kind == "ring":
        es.add((order[-1], order[0]))
elif kind == "any":
    while len(es) < min(m, n * (n - 1)):
        es.add(tuple(rng.sample(range(1, n + 1), 2)))
else:
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es.add((order[i], order[j]))
es = sorted(es)
rng.shuffle(es)
if kind == "back":
    pos = {r: i for i, r in enumerate(order)}
    es.sort(key=lambda e: -pos[e[0]])
print(n, len(es))
print(*[rng.randint(1, top) for _ in range(n)])
for u, v in es:
    print(u, v)
