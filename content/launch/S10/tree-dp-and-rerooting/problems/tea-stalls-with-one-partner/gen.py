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
if style == "zero":
    w = [0] * n
elif style == "one":
    w = [1] * n
elif style == "tiny":
    w = arr(n, 0, 3)
elif style == "few":
    w = arr(n, 1, 3)
elif style == "big":
    w = [10**6] * n
elif style == "wide":
    w = arr(n, 0, 10**6)
else:
    w = [rng.choice([1000000, 999999, 500000]) for _ in range(n)]
out, lab = tree(n, kind)
if style == "hub":
    deg = [0] * (n + 1)
    for a, b in out:
        deg[a] += 1
        deg[b] += 1
    w = [10**6 if deg[i] > 2 else rng.randint(300000, 700000) for i in range(1, n + 1)]
print(n)
print(*w)
for a, b in out:
    print(a, b)
