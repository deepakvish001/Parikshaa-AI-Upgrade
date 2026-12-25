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


n, kind, mode = A[1], A[2], A[3]
print(n)
label = [x + 1 for x in rng.sample(range(n), n)]
if kind == "broom":
    par = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind == "spider":
    par = [1 if i <= 101 else i - 100 for i in range(2, n + 1)]
else:
    par = parents(n, kind)
if mode == "all":
    r = [n] * n
elif mode == "zero":
    r = [0] * n
elif mode == "small":
    r = [rng.randint(0, 3) for _ in range(n)]
elif mode == "mid":
    r = [rng.randint(0, max(1, n // 2)) for _ in range(n)]
elif mode == "big":
    r = [rng.randint(max(0, n - 5), n) for _ in range(n)]
elif mode == "log":
    r = [min(n, rng.randint(0, 2 ** rng.randint(1, 16))) for _ in range(n)]
elif mode == "half":
    r = [rng.choice([1, n]) for _ in range(n)]
else:
    r = [rng.randint(0, n) for _ in range(n)]
print(*r)
for i, p in enumerate(par):
    a, b = label[i + 1], label[p - 1]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
