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


n, kind, top = A[1], A[2], A[3]
if kind == "binary":
    up = parents(n, "binary")
elif kind == "path" or kind == "zigpath":
    up = parents(n, "path")
elif kind == "star":
    up = parents(n, "star")
elif kind == "deep":
    up = parents(n, "deep")
else:
    up = parents(n, "random")
medals = [rng.randint(0, top) for _ in range(n)]
if kind == "path" or kind == "deep":
    if len(A) > 4:
        medals = [i * (top // n) for i in range(n)]
elif kind == "zigpath":
    medals = [i % A[4] for i in range(n)]
elif kind == "equal":
    medals = [top] * n
elif kind == "falling":
    medals = [n - i for i in range(n)]
elif kind == "mostly":
    medals = [i for i in range(n)]
    for _ in range(max(1, n // 5)):
        medals[rng.randrange(n)] = 0
print(n)
print(*medals)
if n > 1:
    print(*up)
