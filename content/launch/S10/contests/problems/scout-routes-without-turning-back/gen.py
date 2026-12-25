import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind, T = A[1], A[2], A[3]
pairs = [(i, j) for i in range(1, n + 1) for j in range(i + 1, n + 1)]
label = perm(n)
if kind == "complete":
    es = pairs
elif kind == "random":
    es = [e for e in pairs if rng.random() < 0.5]
elif kind == "sparse":
    es = rng.sample(pairs, min(len(pairs), rng.randint(0, n + 2)))
elif kind == "tree":
    es = [(i, rng.randint(1, i - 1)) for i in range(2, n + 1)]
elif kind == "star":
    es = [(1, i) for i in range(2, n + 1)]
elif kind == "cycle":
    es = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else pairs
elif kind == "lollipop":
    es = [(i, i + 1) for i in range(1, n)]
    if n >= 3:
        es.append((1, 3))
elif kind == "bipartite":
    es = [(i, j) for i, j in pairs if (i + j) % 2 == 1]
elif kind == "cluster":
    half = max(1, n // 2)
    es = [(i, j) for i, j in pairs if j <= half and rng.random() < 0.9]
    es += [(i, i + 1) for i in range(half, n)]
else:
    es = [e for e in pairs if rng.random() < 0.9]
if T < 0:
    T = 10**18 - rng.randint(0, 1000)
s = rng.randint(1, n)
t = s if rng.random() < 0.35 else rng.randint(1, n)
es = list(es)
rng.shuffle(es)
print(n, len(es), s, t, T)
for a, b in es:
    if rng.random() < 0.5:
        a, b = b, a
    print(label[a - 1], label[b - 1])
