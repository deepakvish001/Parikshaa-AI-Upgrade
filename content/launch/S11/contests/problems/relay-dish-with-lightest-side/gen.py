import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, kind, style = A[1], A[2], A[3]
if kind == "line":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
else:
    up = parents(n, kind)
name = perm(n)
links = [(name[p - 1], name[i + 1]) for i, p in enumerate(up)]
rng.shuffle(links)
if style == "zero":
    w = [0] * n
elif style == "equal":
    w = [rng.choice([1, 10**6])] * n
elif style == "big":
    w = [rng.randint(9 * 10**5, 10**6) for _ in range(n)]
elif style == "skew":
    w = [rng.randint(0, 3) for _ in range(n)]
    for _ in range(max(1, n // 1000)):
        w[rng.randrange(n)] = 10**6
else:
    w = arr(n, 0, 5)
if style == "equal" or kind == "star":
    d = ["1"] * n
else:
    d = ["1" if rng.random() < rng.choice([0.1, 0.5, 0.9]) else "0" for _ in range(n)]
d[rng.randrange(n)] = "1"
print(n)
print(*w)
print("".join(d))
for u, v in links:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)
