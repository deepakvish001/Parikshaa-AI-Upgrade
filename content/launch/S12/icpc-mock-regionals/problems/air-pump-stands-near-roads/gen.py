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


n, kind, price = A[1], A[2], A[3]
if kind == "path":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "brush":
    up = []
    for i in range(2, n + 1):
        up.append(max(1, i - 2) if i % 2 else max(1, i - 1))
elif kind == "spider":
    up = [1 if i % 3 == 2 else i - 1 for i in range(2, n + 1)]
else:
    up = parents(n, kind)
if price == "small":
    cost = [rng.randint(1, 8) for _ in range(n)]
elif price == "one":
    cost = [1] * n
elif price == "max":
    cost = [10**6] * n
elif price == "leafcheap":
    used = set(up)
    cost = [rng.randint(5, 9) if i + 1 in used else 1 for i in range(n)]
elif price == "hubcheap":
    used = set(up)
    cost = [1 if i + 1 in used else rng.randint(5, 9) for i in range(n)]
else:
    cost = [rng.randint(1, 10**6) for _ in range(n)]
print(n)
print(*cost)
if n > 1:
    print(*up)
