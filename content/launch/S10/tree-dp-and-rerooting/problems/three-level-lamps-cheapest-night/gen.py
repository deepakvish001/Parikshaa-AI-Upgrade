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


def tree(n, kind):
    if kind == "spider":
        p = [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
    elif kind == "broom":
        half = max(1, n // 2)
        p = [i - 1 if i <= half else half for i in range(2, n + 1)]
    elif kind == "caterpillar":
        half = max(1, n // 2)
        p = [i - 1 if i <= half else rng.randint(1, half) for i in range(2, n + 1)]
    elif kind == "twostars":
        p = [1 if i <= max(2, n // 2) else 2 for i in range(2, n + 1)]
    else:
        p = parents(n, kind)
    lab = perm(n)
    out = []
    for i, u in enumerate(p):
        a, b = lab[i + 1], lab[u - 1]
        if rng.random() < 0.5:
            a, b = b, a
        out.append((a, b))
    rng.shuffle(out)
    return out, lab
n, kind, style = A[1], A[2], A[3]
out, lab = tree(n, kind)
if style == "off":
    level = [0] * n
else:
    level = arr(n, 0, 2)
if style == "tiny":
    cost = arr(n, 1, 3)
elif style == "one":
    cost = [1] * n
elif style == "big":
    cost = [10**6] * n
else:
    cost = arr(n, 1, 10**6)
if style in ("big", "solvable", "one", "solvable-tiny"):
    turns = arr(n, 0, 2)
    lamp = turns[:]
    for a, b in out:
        lamp[a - 1] += turns[b - 1]
        lamp[b - 1] += turns[a - 1]
    level = [(-x) % 3 for x in lamp]
if style == "solvable-tiny":
    cost = arr(n, 1, 3)
if style == "one-lamp":
    level = [0] * n
    level[rng.randrange(n)] = rng.randint(1, 2)
print(n)
print(*level)
print(*cost)
for a, b in out:
    print(a, b)
