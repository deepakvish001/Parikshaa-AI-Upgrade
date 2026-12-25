import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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


n, q, kind, mode = A[1], A[2], A[3], A[4]
shape = {"random": "random", "path": "path", "star": "star", "binary": "binary", "deep": "deep"}[kind]
up = parents(n, shape) if n > 1 else []
label = list(range(1, n + 1))
if mode != "whole":
    label = [1] + [x + 1 for x in perm(n - 1)] if n > 1 else [1]
    if rng.random() < 0.5:
        label = perm(n)
top = 5 if n <= 50 else 10**9
cables = []
for i, p in enumerate(up):
    a, b = label[i + 1], label[p - 1]
    if rng.random() < 0.5:
        a, b = b, a
    cables.append((a, b, top if mode == "whole" else rng.randint(1, top)))
rng.shuffle(cables)
budget = 20000
print(n, q)
for a, b, w in cables:
    print(a, b, w)
for t in range(q):
    if mode == "whole":
        k = 0
    elif mode == "few":
        k = rng.randint(0, min(2, n - 1))
    elif mode == "many":
        k = rng.randint(0, n - 1)
    elif mode == "one":
        k = min(1, n - 1)
    else:
        k = (n - 1) // 2 if t < 2 else rng.randint(0, min(3, n - 1))
    k = min(k, budget)
    budget -= k
    print(rng.randint(1, n), k, *rng.sample(range(1, n), k))
