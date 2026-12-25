# Args: seed n kind(path|star|binary|deep|random|top|hub|comb|none) pct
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


n, kind, pct = A[1], A[2], A[3]

if kind in ("top", "hub", "comb", "none"):
    cost, need, p = [10000] * n, [1] * n, parents(n, "path")
    if kind == "top":  # only spot 1 matters
        need = [1] + [0] * (n - 1)
        cost, p = arr(n, 500, 10000), parents(n, "random")
    elif kind == "hub":  # a dear middle spot against very many cheap ones
        p, cost = parents(n, "star"), [5000] + [1] * (n - 1)
    elif kind == "comb":  # cheap side spots beside a dear aisle
        p = [i - 2 if i % 2 else i - 1 for i in range(2, n + 1)]
        cost = [10000 if i % 2 else 1 for i in range(1, n + 1)]
        need = [i % 2 for i in range(1, n + 1)]
    else:  # nothing needs to be watched
        need, p = [0] * n, parents(n, "deep")
    print(n)
    print(*cost)
    print(*need)
    print(*p)
    sys.exit()
print(n)
print(*arr(n, 1, 99 if n > 40 else 20))
print(*[1 if rng.randint(1, 100) <= pct else 0 for _ in range(n)])
if n > 1:
    print(*parents(n, kind))
