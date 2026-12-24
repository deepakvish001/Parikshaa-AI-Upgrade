import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()
chain = [(order[i], order[i + 1]) for i in range(n - 1)]
if kind == "chain":
    es = set(chain)
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es.add((order[i], order[j]))
elif kind == "gap":
    cut = rng.randrange(n - 1)
    es = {e for i, e in enumerate(chain) if i != cut}
elif kind == "ring":
    es = set(chain)
    i, j = sorted(rng.sample(range(n), 2))
    es.add((order[j], order[i]))
elif kind == "any":
    while len(es) < min(m, n * (n - 1)):
        es.add(tuple(rng.sample(range(1, n + 1), 2)))
else:
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es.add((order[i], order[j]))
es = sorted(es)
rng.shuffle(es)
print(n, len(es))
for u, v in es:
    print(u, v)
