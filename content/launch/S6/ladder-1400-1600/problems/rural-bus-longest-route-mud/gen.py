import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


# Args: seed n kind top share. share is the percent of mud roads, or a pattern:
#   alternate  mud and tar take turns by village number
#   top        with kind legs: the roads at village 1 are mud, the outer roads are tar
# Kind legs is many arms of two roads that all start at village 1.
n, kind, top, share = A[1], A[2], A[3], A[4]
print(n)
ps = [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)] if kind == "legs" else parents(n, kind)
for i, p in enumerate(ps, 2):
    if share == "alternate":
        mud = i % 2
    elif share == "top":
        mud = 1 if p == 1 else 0
    else:
        mud = 1 if rng.randrange(100) < share else 0
    print(p, rng.randint(1, top), mud)
