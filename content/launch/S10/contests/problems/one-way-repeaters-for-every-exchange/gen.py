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


kind, n, R = A[1], A[2], A[3]
if kind == "path":
    up = parents(n, "path")
elif kind == "star":
    up = parents(n, "star")
elif kind == "binary":
    up = parents(n, "binary")
elif kind == "deep":
    up = parents(n, "deep")
elif kind == "broom":
    half = max(1, n // 2)
    up = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "spider":
    leg = max(1, A[4])
    up = [1 if (i - 2) % leg == 0 else i - 1 for i in range(2, n + 1)]
elif kind == "comb":
    spine = max(1, n // 2)
    up = [i - 1 if i <= spine else rng.randint(max(1, spine - 200) if i % 2 else 1, spine) for i in range(2, n + 1)]
else:
    up = parents(n, "random")
if R == 0:
    R = rng.randint(1, max(1, min(n, 4)))
label = perm(n)
links = []
for i, p in enumerate(up):
    u, v = label[p - 1], label[i + 1]
    links.append((u, v) if rng.random() < 0.5 else (v, u))
rng.shuffle(links)
print(n, R)
for u, v in links:
    print(u, v)
