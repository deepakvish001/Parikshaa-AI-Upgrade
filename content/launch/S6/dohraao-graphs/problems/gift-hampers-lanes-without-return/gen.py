import random
import sys

# Args: seed n k top kind(random|path|star|binary|deep|broom|bait|arms)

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


n, k, top, kind = A[1], A[2], A[3], A[4]
if kind == "broom":
    # a long handle with a bunch of leaves at its end, every leaf needs one
    half = n // 2
    print(n, n - half)
    for i in range(2, n + 1):
        print(min(i - 1, half), rng.randint(1, top))
    print(*range(half + 1, n + 1))
    sys.exit()
if kind == "bait":
    # a very long arm with no hamper, and a short arm that has them all
    half = n // 2
    print(n, k)
    for i in range(2, n + 1):
        if i <= half:
            print(i - 1, top)
        else:
            print(1 if i == half + 1 else rng.randint(half + 1, i - 1), rng.randint(1, 10))
    print(*rng.sample(range(half + 1, n + 1), k))
    sys.exit()
if kind == "arms":
    # a short arm and a long arm from the shop; the long one must come last
    half = n // 2
    print(n, 2)
    for i in range(2, n + 1):
        print(1 if i == half + 1 else i - 1, 1 if i <= half else top)
    print(n, half)
    sys.exit()
up = parents(n, kind)
print(n, k)
for p in up:
    print(p, rng.randint(1, top))
print(*rng.sample(range(1, n + 1), k))
