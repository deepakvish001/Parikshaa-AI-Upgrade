# Args: seed n kind(path|star|binary|deep|random|tie|side|back|hub) pct hi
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


n, kind, pct, hi = A[1], A[2], A[3], A[4]

if kind in ("tie", "side", "back", "hub"):
    if kind == "tie":  # equal prices, many sheds pay the same
        p, up, c = parents(n, "path"), [i % 2 for i in range(n - 1)], [hi] * (n - 1)
    elif kind == "side":  # the costliest wrong channel hangs off the main lane
        p = [i - 2 if i % 2 else max(1, i - 1) for i in range(2, n + 1)]
        up = [0 if i % 2 else 1 for i in range(2, n + 1)]
        c = [rng.randint(1, 5) if i % 2 else rng.randint(1, hi) for i in range(2, n + 1)]
    elif kind == "back":  # every channel flows towards shed 1
        p, up, c = parents(n, "path"), [1] * (n - 1), [hi] * (n - 1)
    else:  # one hub, all channels flow into it
        p, up, c = parents(n, "star"), [1] * (n - 1), arr(n - 1, 1, hi)
    print(n)
    print(*p)
    print(*up)
    print(*c)
    sys.exit()
print(n)
if n > 1:
    print(*parents(n, kind))
    print(*[1 if rng.randint(1, 100) <= pct else 0 for _ in range(n - 1)])
    print(*arr(n - 1, 1, hi))
