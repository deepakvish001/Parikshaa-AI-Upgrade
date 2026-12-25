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

n, q, kind, mode, top = A[1], A[2], A[3], A[4], A[5]
tracks = shape(n, kind)
rows = []
left = 30000
for i in range(q):
    if mode == "all":
        k = n
    elif mode == "two":
        k = 2
    elif mode == "small":
        k = rng.randint(2, min(7, n))
    else:
        k = rng.randint(2, n)
    k = max(2, min(k, left - 2 * (q - i - 1), n))
    left -= k
    x = rng.choice([1, k - 1, rng.randint(1, k - 1), k // 2])
    x = max(1, min(x, k - 1))
    rows.append([x, k - x] + rng.sample(range(1, n + 1), k))
print(n, len(rows))
for a, b in tracks:
    if top > 100:
        w = rng.randint(top // 2, top) if rng.random() < 0.8 else rng.randint(1, top)
    else:
        w = rng.randint(1, top)
    print(a, b, w)
for row in rows:
    print(*row)
