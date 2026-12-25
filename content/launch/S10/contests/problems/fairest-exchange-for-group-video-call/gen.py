import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, kind, q, shape, weights = A[1], A[2], A[3], A[4], A[5]
if kind == "broom":
    half = n // 2
    par = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "comb":
    par = [i - 2 if i % 2 == 1 and i > 2 else max(1, i - 2) if i % 2 == 0 else 1 for i in range(2, n + 1)]
elif kind == "arms":
    par = [1 if i <= 4 else i - 3 for i in range(2, n + 1)]
else:
    par = parents(n, kind)
print(n)
for i, p in enumerate(par):
    if weights == "unit":
        w = 1
    elif weights == "small":
        w = rng.randint(1, 5)
    elif weights == "big":
        w = rng.randint(999000, 10**6)
    elif weights == "skew":
        w = 10**6 if rng.random() < 0.1 else rng.randint(1, 3)
    else:
        w = rng.randint(1, 10**6)
    print(p, w)
limit = 30000
sizes = []
for c in range(q):
    if shape == "one":
        k = n
    elif shape == "pairs":
        k = 2
    elif shape == "triples":
        k = 3
    elif shape == "mixed":
        k = rng.randint(1, 6)
    else:
        k = rng.randint(1, n)
    k = max(1, min(k, n, limit))
    if k > limit:
        break
    limit -= k
    sizes.append(k)
    if limit == 0:
        break
print(len(sizes))
for k in sizes:
    users = rng.sample(range(1, n + 1), k)
    print(k, *users)
