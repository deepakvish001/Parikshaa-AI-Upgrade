import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind, levels = A[1], A[2], A[3], A[4]
es = []


def pair():
    a = rng.randint(1, n)
    b = rng.randint(1, n - 1)
    return a, b + (b >= a)


if kind == "random":
    for _ in range(m):
        a, b = pair()
        es.append((a, b, rng.randint(1, levels)))
elif kind == "path":
    for i in range(1, min(n, m + 1)):
        es.append((i, i + 1, 1 + (i - 1) * levels // n))
elif kind == "star":
    for i in range(2, min(n, m + 1) + 1):
        es.append((1, i, rng.randint(1, levels)))
elif kind == "hubs":
    for i in range(m):
        hub = rng.randint(1, 3 if n > 3 else 1)
        other = rng.randint(1, n - 1)
        es.append((hub, other + (other >= hub), rng.randint(1, levels)))
elif kind == "tree":
    for i in range(2, min(n, m + 1) + 1):
        es.append((rng.randint(max(1, i - 3), i - 1), i, levels - (i - 2) * (levels - 1) // n))
elif kind == "cycle":
    for i in range(min(n, m)):
        es.append((i + 1, (i + 1) % n + 1, 1 + i % levels))
elif kind == "mixed":
    half = n // 2
    for i in range(1, half):
        es.append((i, i + 1, i))
    while len(es) < m:
        a = rng.randint(1, half)
        es.append((a, rng.randint(half + 1, n), rng.randint(1, levels)))
extra = rng.randint(1, max(1, m - len(es))) if kind in ("path", "star", "tree", "cycle") and n <= 50 else 0
for _ in range(extra):
    if len(es) < m:
        a, b = pair()
        es.append((a, b, rng.randint(1, levels)))
rng.shuffle(es)
names = perm(n)
print(n, len(es))
for a, b, w in es:
    if rng.random() < 0.5:
        a, b = b, a
    print(names[a - 1], names[b - 1], w)
