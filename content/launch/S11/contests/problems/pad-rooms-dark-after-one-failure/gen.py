import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
k = A[4]
lab = list(range(1, n + 1))
rng.shuffle(lab)
es = []
gens = None
if kind == "random":
    for _ in range(m if n > 1 else 0):
        a, b = rng.sample(range(n), 2)
        es.append((a, b))
elif kind == "path":
    es = [(i, i + 1) for i in range(n - 1)]
    gens = [0]
elif kind == "ends":
    es = [(i, i + 1) for i in range(n - 1)]
    gens = [0, n - 1]
elif kind == "tree":
    es = [(rng.randrange(max(0, i - 3), i), i) for i in range(1, n)]
elif kind == "cycles":
    i = 0
    while i + 3 < n:
        es += [(i, i + 1), (i + 1, i + 2), (i + 2, i), (i + 2, i + 3)]
        i += 3
    gens = [0] + [rng.randrange(n) for _ in range(k - 1)]
elif kind == "broom":
    half = n // 2
    es = [(i, i + 1) for i in range(half)] + [(half, i) for i in range(half + 1, n)]
    gens = [0]
elif kind == "star":
    es = [(0, i) for i in range(1, n)]
else:
    half = n // 2
    es = [(i, i + 1) for i in range(half - 1)] + [(i, i + 1) for i in range(half, n - 1)]
    gens = [0]
if gens is None:
    gens = rng.sample(range(n), k)
gens = sorted(set(gens))
es = es[:m]
rng.shuffle(es)
print(n, len(es), len(gens))
g = [lab[x] for x in gens]
rng.shuffle(g)
print(*g)
for a, b in es:
    print(lab[a], lab[b])
