# Args: seed n kind(path|star|binary|deep|random|equal|comb|big)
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


n, kind = A[1], A[2]

if kind in ("equal", "star", "comb", "big"):
    if kind == "equal":  # equal loads on a binary yard
        b, p = [7] * n, parents(n, "binary")
    elif kind == "star":  # a heavy middle kiln may keep only one lit neighbour
        b, p = [10000] + arr(n - 1, 1, 3), parents(n, "star")
    elif kind == "comb":  # heavy spine, each spine kiln has two side kilns
        p = [i - 3 if i % 3 == 1 else i - ((i - 1) % 3) for i in range(2, n + 1)]
        b = [1000 if (i - 1) % 3 == 0 else 600 for i in range(1, n + 1)]
    else:  # largest load on the longest path
        b, p = [10000] * n, parents(n, "path")
    print(n)
    print(*b)
    print(*p)
    sys.exit()
print(n)
print(*arr(n, 1, 99 if n > 40 else 20))
if n > 1:
    print(*parents(n, kind))
