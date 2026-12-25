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
#   line     one long line, so there is no pair at all
#   homes    two parents in generation 1 and every other person their child, siblings very close in age
#   levels   every person has a different age, and close ages fall in different generations
#   apart    two long lines from person 1, one side young and one side as old as hi
n, kind, hi = A[1], A[2], A[3]
print(n)
if kind in ("line", "homes", "levels", "apart"):
    if kind == "line":
        print(*arr(n, 0, hi))
        print(*parents(n, "path"))
    elif kind == "homes":
        up = [1, 1] + [2 + i % 2 for i in range(n - 3)]
        # ages of home 2 are multiples of 1000, ages of home 3 sit 7 or more away from them
        print(0, 1, 2, *[rng.randrange(0, hi // 1000) * 1000 + (0 if p == 2 else rng.randint(7, 500)) for p in up[2:]])
        print(*up)
    elif kind == "levels":
        print(*range(n))
        print(*parents(n, "binary"))
    else:
        print(0, *[0 if i % 2 == 0 else hi for i in range(2, n + 1)])
        print(*[max(1, i - 2) for i in range(2, n + 1)])
    sys.exit(0)
print(*arr(n, 0, hi))
if n > 1:
    print(*parents(n, kind))
