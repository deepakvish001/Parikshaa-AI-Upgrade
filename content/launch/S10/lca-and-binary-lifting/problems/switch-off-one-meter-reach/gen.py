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


n, q, kind = A[1], A[2], A[3]
if kind == "comb":
    par = [max(1, i - 2) for i in range(2, n + 1)]
else:
    par = parents(n, kind)
print(n, q)
print(*par)
for _ in range(q):
    roll = rng.random()
    if kind in ("path", "comb") or roll < 0.3:
        l = rng.randint(1, max(1, n // 10))
        r = rng.randint(max(l + 1, n - n // 10), n)
    elif roll < 0.6:
        l = rng.randint(1, n - 1)
        r = min(n, l + rng.randint(1, 4))
    else:
        l, r = sorted(rng.sample(range(1, n + 1), 2))
    print(l, r)
