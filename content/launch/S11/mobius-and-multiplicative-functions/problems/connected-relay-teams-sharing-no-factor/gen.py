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


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 12)
    shape = "random"
elif kind == "composite":
    a = [rng.choice([1, 2, 3, 6, 10, 15, 30]) for _ in range(n)]
    shape = "random"
elif kind == "path":
    a = [rng.choice([2, 3, 6, 35]) for _ in range(n)]
    shape = "path"
elif kind == "star":
    a = [rng.choice([1, 2, 3, 5, 30]) for _ in range(n)]
    shape = "star"
elif kind == "ones":
    a = [1] * n
    shape = "star"
elif kind == "line":
    a = [1] * n
    shape = "path"
elif kind == "rich":
    a = [rng.choice([30030, 39270, 43890, 46410, 1]) for _ in range(n)]
    shape = "binary"
elif kind == "big":
    a = arr(n, 90000, 100000)
    shape = "deep"
else:
    a = arr(n, 1, 100000)
    shape = "random"
label = perm(n)
links = []
if n > 1:
    for child, p in enumerate(parents(n, shape), start=2):
        e = [label[p - 1], label[child - 1]]
        rng.shuffle(e)
        links.append(e)
rng.shuffle(links)
print(n)
print(*a)
for u, v in links:
    print(u, v)
