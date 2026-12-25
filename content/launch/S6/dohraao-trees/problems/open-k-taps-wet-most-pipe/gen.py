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


# Args: seed n k kind hi. kind: random, binary, deep, star, path; and for the anti group:
#   trunk  a long expensive line with very many short pipes hanging from its far end
#   comb   a long line with a tooth at every joint, the teeth of many lengths
#   spokes many lines of different lengths from the tank, with fewer taps than lines
#   bait   short first pipes that lead to very long ones, beside long dead ends
n, k, kind, hi = A[1], A[2], A[3], A[4]
print(n, k)
if kind in ("trunk", "comb", "spokes", "bait"):
    if kind == "trunk":
        half = n // 2
        print(*[i - 1 if i <= half else half for i in range(2, n + 1)])
        print(*[hi if i <= half else rng.randint(1, 100) for i in range(2, n + 1)])
    elif kind == "comb":
        print(*[1 if i <= 3 else (i - 2 if i % 2 == 0 else i - 3) for i in range(2, n + 1)])
        print(*arr(n - 1, 1, hi))
    elif kind == "spokes":
        tips = [1] * 500
        up = []
        for i in range(2, n + 1):
            s = min(rng.randrange(500), rng.randrange(500))
            up.append(tips[s])
            tips[s] = i
        print(*up)
        print(*arr(n - 1, 1, hi))
    else:
        # joints come in threes under the tank: a -> b (short, then long), and c (medium dead end)
        up, length = [], []
        for i in range(2, n + 1):
            r = (i - 2) % 3
            up.append(i - 1 if r == 1 else 1)
            if r == 0:
                length.append(rng.randint(1, 10))
            elif r == 1:
                length.append(rng.randint(hi - 1000, hi))
            else:
                length.append(rng.randint(hi // 2, hi // 2 + 1000))
        print(*up)
        print(*length)
    sys.exit(0)
if n > 1:
    print(*parents(n, kind))
    print(*arr(n - 1, 1, hi))
