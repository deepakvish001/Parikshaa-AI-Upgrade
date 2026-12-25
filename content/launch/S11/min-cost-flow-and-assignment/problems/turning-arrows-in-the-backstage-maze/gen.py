import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
top = 1000
if kind == "small":
    top = 4
es = []
if kind == "odd" or kind == "anyodd":
    for i in range(m):
        a, b = rng.sample(range(1, n + 1), 2)
        es.append((a, b))
else:
    while len(es) < m:
        length = rng.randint(2, min(n, m - len(es) + 1, 6))
        if m - len(es) < 2:
            break
        length = max(2, min(length, m - len(es)))
        walk = rng.sample(range(1, n + 1), length)
        for i in range(length):
            a, b = walk[i], walk[(i + 1) % length]
            if rng.random() < (0.5 if kind != "allback" else 0.9):
                a, b = b, a
            es.append((a, b))
    es = es[:m]
if kind == "grid":
    es = []
    while len(es) + 4 <= m:
        a, b = rng.sample(range(2, n + 1), 2)
        es += [(1, a), (1, b), (b, a), (a, b)]
rng.shuffle(es)
print(n, len(es))
for a, b in es:
    w = rng.randint(1, top)
    if kind == "equal":
        w = 1000
    if kind == "twoprice":
        w = rng.choice((1, 1000))
    print(a, b, w)
