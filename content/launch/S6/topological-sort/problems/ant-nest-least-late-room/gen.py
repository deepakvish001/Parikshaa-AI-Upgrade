import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()
if kind == "path":
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
else:
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es.add((order[i], order[j]))
es = sorted(es)
if kind == "ring" and es:
    u, v = es[rng.randrange(len(es))]
    es = sorted(set(es) | {(v, u)})
rng.shuffle(es)
t = [rng.randint(1, top) for _ in range(n)]
total = sum(t)
print(n, len(es))
print(*t)
print(*[rng.randint(0, total) for _ in range(n)])
for u, v in es:
    print(u, v)
