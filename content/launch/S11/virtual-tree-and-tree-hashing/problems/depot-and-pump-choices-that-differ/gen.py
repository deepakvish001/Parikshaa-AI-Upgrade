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


def shape(n, kind):
    # a tree on n junctions with shuffled numbers
    if kind == "broom":
        half = max(1, n // 2)
        par = [i - 1 if i <= half else half for i in range(2, n + 1)]
    elif kind == "cater":
        half = max(1, n // 2)
        par = [i - 1 if i <= half else rng.randint(1, half) for i in range(2, n + 1)]
    elif kind == "spokes":
        par = [1 if i <= 5 else i - 4 for i in range(2, n + 1)]
    else:
        par = parents(n, kind)
    lab = perm(n)
    out = []
    for i in range(2, n + 1):
        a, b = lab[par[i - 2] - 1], lab[i - 1]
        out.append((a, b) if rng.random() < 0.5 else (b, a))
    rng.shuffle(out)
    return out


def joined(par):
    n = len(par) + 1
    lab = perm(n)
    out = [(lab[u - 1], lab[i + 1]) for i, u in enumerate(par)]
    rng.shuffle(out)
    return n, out


n, kind = A[1], A[2]
if kind == "arms":
    # arms of all different lengths: nothing is symmetric
    par, total, length = [], 1, 1
    while total + length <= n:
        for step in range(length):
            total += 1
            par.append(1 if step == 0 else total - 1)
        length += 1
    size, tracks = joined(par)
elif kind == "copies":
    base = parents(max(1, (n - 1) // 4), "random")
    m = len(base) + 1
    par = []
    for c in range(4):
        if 1 + (c + 1) * m > n:
            break
        par += [1] + [1 + c * m + u for u in base]
    size, tracks = joined(par)
elif kind == "look":
    # many branches of two shapes with the same size and height
    par, total, i = [], 1, 0
    while total + 5 <= n:
        top = total + 1
        par += [1, top, top] + ([top + 1, top + 1] if i % 2 else [top + 1, top + 2])
        total += 5
        i += 1
    size, tracks = joined(par)
elif kind == "mirror":
    half = max(1, n // 2)
    base = parents(half, rng.choice(["random", "deep", "binary"]))
    par = base + [1] + [half + u for u in base]
    size, tracks = joined(par)
else:
    size, tracks = n, shape(n, kind)
print(size)
for a, b in tracks:
    print(a, b)
