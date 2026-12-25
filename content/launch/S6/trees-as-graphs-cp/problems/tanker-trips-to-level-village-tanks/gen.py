import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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
    p = parents(n, kind) if n > 1 else []
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    E = []
    for i, q in enumerate(p):
        e = [lab[q - 1], lab[i + 1]]
        rng.shuffle(e)
        E.append(e)
    rng.shuffle(E)
    return E
# Args: seed n kind cap span. kind is a tree shape, or one of the aimed modes:
# "heavy": a line from tank 1 with every balance near +span and the longest roads (needs 64 bits).
# "crumbs": a star with tiny balances under a big cap (round up road by road, not once at the end).
# "pairs": a line from tank 1 with +x, -x in turn, so the nets cancel below.
# "short": a deep tree where every tank is short of water (negative rounding).
n, kind, cap, span = A[1], A[2], A[3], A[4]
print(n, cap)
if kind == "heavy":
    print(*arr(n, span - 3, span))
    for i in range(1, n):
        print(i, i + 1, 1000)
elif kind == "crumbs":
    print(*arr(n, -span, span))
    for i in range(2, n + 1):
        print(1, i, rng.randint(900, 1000))
elif kind == "pairs":
    bal = [0]
    while len(bal) < n:
        x = rng.randint(1, span)
        bal += [x, -x]
    print(*bal[:n])
    for i in range(1, n):
        print(i, i + 1, rng.randint(1, 1000))
elif kind == "short":
    print(*arr(n, -span, -1))
    for e in tree(n, "deep"):
        print(*e, rng.randint(1, 1000))
else:
    print(*arr(n, -span, span))
    for e in tree(n, kind):
        print(*e, rng.randint(1, 1000))
