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


n, q, kind, shape = A[1], A[2], A[3], A[4]
print(n, q)
if kind == "all":
    c = perm(n)
elif kind == "same":
    c = [rng.randint(1, n)] * n
elif kind == "few":
    c = [rng.randint(1, min(n, 3)) for _ in range(n)]
elif kind == "rise":
    c = list(range(n, 0, -1))
elif kind == "half":
    c = [rng.randint(1, max(1, n // 2)) for _ in range(n)]
else:
    c = [rng.randint(1, n) for _ in range(n)]
print(*c)
up = parents(n, shape) if n > 1 else []
if up:
    print(*up)
kinds = len(set(c))
for i in range(q):
    v = rng.randint(1, n)
    if n > 1000:
        v = rng.choice([1, rng.randint(1, 20), rng.randint(1, n)])
    k = rng.randint(1, kinds)
    if n > 1000 and i % 2:
        k = rng.randint(max(1, kinds - 50), kinds)
    elif n <= 1000 and i % 3 == 0:
        k = rng.randint(1, min(n, 3))
    print(v, k)
