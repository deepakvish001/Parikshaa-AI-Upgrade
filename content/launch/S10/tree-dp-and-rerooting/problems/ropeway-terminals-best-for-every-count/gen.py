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
n, kind, style = A[1], A[2], A[3]
top = 10**9
def pay():
    if style == "tiny":
        return rng.randint(0, 3), rng.randint(0, 3)
    if style == "one-end":
        return rng.randint(500, top), rng.randint(0, 100)
    if style == "two-ends":
        return rng.randint(0, 100), rng.randint(500, top)
    if style == "big":
        return top, top
    if style == "mixed":
        return rng.choice([(top, 0), (0, top), (top // 2, top // 2), (top, top)])
    if style == "double":
        x = rng.randint(1, top // 3)
        return x, min(top, 2 * x + rng.randint(-1, 1))
    return rng.randint(0, top), rng.randint(0, top)
out, lab = tree(n, kind)
print(n)
for a, b in out:
    x, y = pay()
    print(a, b, x, y)
