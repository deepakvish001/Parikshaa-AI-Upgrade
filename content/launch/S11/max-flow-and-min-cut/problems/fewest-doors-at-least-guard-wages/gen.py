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
elif kind == "chain":
    stops = [1] + rng.sample(range(2, n), n - 2) + [n]
    base = rng.randint(2, max(2, hi))
    for a, b in zip(stops, stops[1:]):
        parts = rng.randint(1, min(3, base))
        for p in range(parts):
            es.append((a, b, base // parts + (1 if p < base % parts else 0)))
    es = es[:m]
elif kind == "bundle":
    many = min(A[5], (m - 2) // 1)
    es = [(1, 2, min(hi, many)), (n, 2, 1)]
    es = [(1, 2, min(hi, many + A[6]))] + [(2, n, 1)] * many
    es = es[:m]
elif kind == "layers":
    width = A[5]
    layers = [[1]] + [list(range(s, min(s + width, n))) for s in range(2, n, width)] + [[n]]
    for i in range(m):
        k = i % (len(layers) - 1)
        es.append((rng.choice(layers[k]), rng.choice(layers[k + 1]), rng.randint(1, hi)))
else:
    for i in range(m):
        v = 2 + i % (n - 2)
        es.append((1, v, hi) if (i // (n - 2)) % 2 == 0 else (v, n, hi))
rng.shuffle(es)
print(n, len(es))
for u, v, c in es:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v, c)
