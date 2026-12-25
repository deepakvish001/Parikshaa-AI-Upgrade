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
    if kind == "comb":
        # a long spine, then short side chains that hang from it
        half = n // 2
        out = list(range(1, half))
        for i in range(half + 1, n + 1):
            out.append(i - 1 if i > half + 1 and rng.random() < 0.8 else rng.randint(1, half))
        return out
    if kind == "broom":
        # a long handle, then many towers that all hang near its end
        half = n // 2
        return list(range(1, half)) + [rng.randint(half - 20, half) for _ in range(half + 1, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


# Args: seed n mode kind top. mode is one, all, half, any or L itself; kind is the tree shape
# (path, star, binary, deep, random, comb, broom); top is the largest mask, or bits for one-bit
# masks that change with the tower number, so one link more or less always shows.
n, mode, kind, top = A[1], A[2], A[3], A[4]
limit = {"one": 1, "all": n - 1, "half": max(1, n // 2)}.get(mode) or (mode if isinstance(mode, int) else rng.randint(1, n - 1))
print(n, limit)
for i, p in enumerate(parents(n, kind), 2):
    print(p, 1 << i % 20 if top == "bits" else rng.randint(0, top))
