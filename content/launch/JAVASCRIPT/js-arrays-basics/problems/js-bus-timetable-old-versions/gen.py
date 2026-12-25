import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, k, q, kind = A[1], A[2], A[3], A[4]
words = ["adda", "bazar", "chowk", "depot", "fort", "gate", "haat", "lake"][: 3 if kind == "few" else 8]
first = []
print(m)
for i in range(m):
    size = k if kind in ("wide", "chain") else rng.randint(1, k)
    first.append([rng.choice(words) for _ in range(size)])
    print(100 + i, size, *first[-1])
print(q)
versions = [first]
for i in range(1, q + 1):
    v = 0 if kind == "root" else i - 1 if kind == "chain" else rng.randint(0, i - 1)
    r = 0 if kind == "one" else rng.randrange(m)
    s = rng.randrange(len(versions[v][r]))
    name = versions[v][r][s] if kind == "same" or rng.random() < 0.2 else rng.choice(words)
    new = [row[:] for row in versions[v]]
    new[r][s] = name
    versions.append(new)
    print(v, r + 1, s + 1, name)
