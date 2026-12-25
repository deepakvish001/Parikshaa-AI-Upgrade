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


# Args: seed n kind hi. kind: random, binary, deep, star, path; and for the anti group:
#   levels   deep tree with only the salaries 0..20 times 1000 (the same salary many times on a path)
#   cousins  binary tree where a whole level has nearly one salary and levels are far apart
#   extreme  head earns 0, everyone else earns hi or close to it, all under the head
#   highup   a few top bosses with spread salaries, then a long chain copying them closely
n, kind, hi = A[1], A[2], A[3]
print(n)
if kind in ("levels", "cousins", "extreme", "highup"):
    if kind == "levels":
        print(*[rng.randint(0, 20) * 1000 for _ in range(n)])
        print(*parents(n, "deep"))
    elif kind == "cousins":
        print(*[i.bit_length() * 1000000 + rng.randint(0, 2) for i in range(1, n + 1)])
        print(*parents(n, "binary"))
    elif kind == "extreme":
        print(0, *[hi - rng.randint(0, 3) for _ in range(n - 1)])
        print(*parents(n, "star"))
    else:
        top = [i * 1000000 for i in range(100)]
        print(*(top + [rng.choice(top) + rng.randint(0, 5) for _ in range(n - 100)]))
        print(*parents(n, "path"))
    sys.exit(0)
print(*arr(n, 0, hi))
if n > 1:
    print(*parents(n, kind))
