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


kind, n = A[1], A[2]
q = max(n, 6) if n < 100 else n
if kind == "path":
    up = parents(n, "path")
elif kind == "star":
    up = parents(n, "star")
elif kind in ("binary", "deep"):
    up = parents(n, kind)
else:
    up = parents(n, "random")
big = 10**9 if kind in ("path", "heavy") else rng.choice([0, 3, 10, 10**9])
print(n, q)
if n > 1:
    print(*up)
print(*[rng.randint(big // 2, big) for _ in range(n)])
low = 1
for i in range(q):
    v = rng.randint(1, n)
    if kind in ("path", "heavy") and i % 3 == 0:
        v = rng.randint(1, min(n, 5))
    if kind == "nested" or (kind == "path" and i % 3 == 1):
        v = rng.randint(1, min(n, 8))
    if rng.random() < (0.75 if kind != "updates" else 0.25):
        print(1, v)
    else:
        print(2, rng.randint(1, n), rng.randint(0, big))
