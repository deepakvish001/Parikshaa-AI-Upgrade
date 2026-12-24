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


n, q, kind, mode = A[1], A[2], A[3], A[4]
print(n, q, rng.randint(0, (n - 1) // 2))
for p in parents(n, kind):
    t = rng.randint(1, 10 if mode == "small" else 10**6)
    s = rng.randint(1, 30 if mode == "small" else 10**9)
    print(p, t, s)
for _ in range(q):
    if mode == "ends":
        print(rng.randint(max(1, n - 50), n), rng.randint(1, min(n, 50)))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
