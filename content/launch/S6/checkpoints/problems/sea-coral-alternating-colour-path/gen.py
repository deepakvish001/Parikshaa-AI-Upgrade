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


n, kind, letters = A[1], A[2], A[3]
print(n)
par = parents(n, kind)
if kind == "star" or kind == "stripes":
    par = parents(n, "star" if kind == "star" else "path")
if kind == "stripes":
    print("".join("ab"[i % 2] for i in range(n)))
else:
    print("".join(rng.choice("abcdefgh"[:letters]) for _ in range(n)))
if n > 1:
    print(*par)
