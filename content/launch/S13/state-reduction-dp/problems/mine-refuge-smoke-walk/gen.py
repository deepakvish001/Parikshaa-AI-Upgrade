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


n, shape, people, price, top = A[1], A[2], A[3], A[4], A[5]
if shape.startswith("legs"):
    # tunnels of the same length that all start at chamber 1
    size = int(shape[4:])
    up = [1 if (i - 2) % size == 0 else i - 1 for i in range(2, n + 1)]
elif shape == "comb":
    up = [max(1, i - 2) if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
    up = [min(u, i - 1) for i, u in zip(range(2, n + 1), up)]
elif shape == "near":
    up = [rng.randint(max(1, i - 4), i - 1) for i in range(2, n + 1)]
else:
    up = parents(n, shape)
if people == "ones":
    crew = [1] * n
elif people == "small":
    crew = [rng.randint(1, 3) for _ in range(n)]
elif people == "some-big":
    crew = [1000 if rng.random() < 0.05 else 1 for _ in range(n)]
elif people == "full":
    crew = [1000] * n
else:
    crew = [rng.randint(1, 1000) for _ in range(n)]
if price == "flat":
    cost = [top] * n
elif price == "first":
    cost = [1] + [top] * (n - 1)
elif price == "last":
    cost = [top] * (n - 1) + [1]
elif price == "few-cheap":
    cost = [rng.randint(1, max(1, top // 50)) if rng.random() < 0.03 else rng.randint(top - top // 10, top) for _ in range(n)]
elif price == "close":
    cost = [rng.randint(max(1, top - 3), top) for _ in range(n)]
else:
    cost = [rng.randint(1, top) for _ in range(n)]
print(n)
if n > 1:
    print(*up)
print(*crew)
print(*cost)
