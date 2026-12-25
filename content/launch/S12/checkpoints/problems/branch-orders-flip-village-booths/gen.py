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


kind = A[1]
n, q, shape, start = A[2], A[3], A[4], A[5]
def booth(i):
    if start == "all":
        return "1"
    if start == "none":
        return "0"
    if start == "alt":
        return "1" if i % 2 == 0 else "0"
    if start == "most":
        return "1" if rng.random() < 0.85 else "0"
    return rng.choice("01")
print(n, q)
print("".join(booth(i) for i in range(n)))
up = list(parents(n, shape)) if n > 1 else []
if n > 1:
    print(*up)
def vertex():
    if kind == "top":
        return rng.randint(1, min(n, 3))
    if kind == "second":
        return min(n, 2)
    return rng.randint(1, n)
for i in range(q):
    if i == q - 1:
        print(2, vertex())
    elif kind == "top":
        print(rng.choice([1, 2, 2]), vertex() if rng.random() < 0.8 else rng.randint(1, n))
    elif kind == "second":
        print(1 if i % 2 == 0 else 2, vertex() if i % 4 < 2 else 1)
    else:
        print(rng.choice([1, 2]), vertex())
