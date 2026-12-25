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
n, kind = A[1], A[2]
if kind == "twigs":
    p = [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
    p = p[:-1] + [1]
elif kind == "hubline":
    half = max(1, n // 2)
    p = [i - 1 if i <= half else half for i in range(2, n + 1)]
else:
    p = None
if p is None:
    out, lab = tree(n, kind)
else:
    lab = perm(n)
    out = [(lab[i + 1], lab[u - 1]) for i, u in enumerate(p)]
    rng.shuffle(out)
print(n)
for a, b in out:
    print(a, b)
