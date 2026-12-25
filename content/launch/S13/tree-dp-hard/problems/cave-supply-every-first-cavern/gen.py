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


n, kind, values, ms, mt = A[1:6]
if kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "hubs":
    h = max(1, int(n ** 0.5))
    up = [1 if i <= h else rng.randint(1, h) for i in range(2, n + 1)]
elif kind == "broom":
    h = n // 2
    up = [i - 1 if i <= h else rng.choice([1, h]) for i in range(2, n + 1)]
else:
    up = parents(n, kind)
print(n)
for i in range(2, n + 1):
    s, t = rng.randint(1, ms), rng.randint(1, mt)
    if values == "same":
        s, t = ms, mt
    elif values == "against":
        t = max(1, mt - s)
    elif values == "with":
        t = min(mt, s + rng.randint(0, 2))
    elif values == "onebig" and i % 5 == 0:
        s, t = ms * 10, 1
    print(up[i - 2], s, t)
