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


n, q, smax, dmax, tmax, kind, tree = A[1:8]
p = parents(n, tree) if n > 1 else []
s = [rng.randint(0, smax) for _ in range(n)]
d = [rng.randint(0, dmax) for _ in range(n)]
if kind == "gate":
    s[0] = min(10**5, smax * n)
elif kind == "peaks":
    d = [dmax if rng.randint(1, max(2, n // 40)) == 1 else rng.randint(0, 9) for _ in range(n)]
elif kind == "same":
    s = [smax] * n
    d = [dmax] * n
elif kind == "deepneed":
    d = [dmax * i // n for i in range(1, n + 1)]
elif kind == "gateneed":
    d = [dmax * (n - i) // n for i in range(n)]
elif kind == "plenty":
    d = [rng.randint(0, 1) for _ in range(n)]
print(n, q)
if n > 1:
    print(*p)
print(*s)
print(*d)
print(*[rng.randint(0, tmax) for _ in range(q)])
