import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, hi, kind = A[1], A[2], A[3], A[4]
es = []
if kind == "random":
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        es.append((u, v, rng.randint(1, hi)))
elif kind == "path":
    same = rng.randint(1, hi)
    es = [(i, i + 1, same) for i in range(1, n)]
    if hi > 1:
        k = rng.randrange(len(es))
        es[k] = (es[k][0], es[k][1], rng.randint(1, hi))
elif kind == "lanes":
    mid = list(range(2, n))
    rng.shuffle(mid)
    step = max(1, A[5])
    for s in range(0, len(mid), step):
        chain = [1] + mid[s:s + step] + [n]
        for a, b in zip(chain, chain[1:]):
            es.append((a, b, rng.randint(1, hi)))
    es = es[:m]
    while len(es) < m:
        u, v = rng.sample(range(1, n + 1), 2)
        es.append((v, u, 1) if u < v else (u, v, rng.randint(1, hi)))
else:
    width = max(1, A[5])
    layers = [[1]] + [list(range(s, min(s + width, n))) for s in range(2, n, width)] + [[n]]
    for i in range(m):
        k = rng.randrange(len(layers) - 1)
        es.append((rng.choice(layers[k]), rng.choice(layers[k + 1]), rng.randint(1, hi)))
rng.shuffle(es)
es = es[:m]
print(n, len(es))
for e in es:
    print(*e)
