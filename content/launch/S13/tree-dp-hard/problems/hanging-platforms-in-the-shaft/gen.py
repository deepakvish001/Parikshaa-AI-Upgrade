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


n, kind, values, top, w = A[1:6]
if kind == "cater":
    # a line of even numbers, each with a leaf that is met first
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "cater2":
    # a line of odd numbers, each with a leaf that is met after the line
    up = [max(1, i - 1 if i % 2 else i - 2) for i in range(2, n + 1)]
elif kind == "comb":
    h = max(2, int(n ** 0.5))
    up = [i - 1 if i <= h or (i - 1) % h else (i - 1) // h for i in range(2, n + 1)]
elif kind == "legs":
    legs = max(2, int(n ** 0.5))
    up = [1 if i <= legs + 1 else i - legs for i in range(2, n + 1)]
else:
    up = parents(n, kind)
deep = [0] * (n + 1)
for i, p in enumerate(up, 2):
    deep[i] = deep[p] + 1
low, high = [], []
for i in range(n - 1):
    x, y = sorted((rng.randint(0, w), rng.randint(0, w)))
    if values == "exact":
        y = x
    elif values == "wide":
        x, y = 0, w
    elif values == "top":
        x = y = w
    low.append(x)
    high.append(y)
d = arr(n, 0, top)
if values == "upside":
    # the deeper in the tree, the higher the platform hangs now
    most = max(deep)
    d = [min(top, max(0, top * (most - deep[i]) // max(1, most) + rng.randint(-2, 2))) for i in range(1, n + 1)]
elif values == "near":
    d = [min(top, max(0, deep[i] * w // 2 + rng.randint(-w, w))) for i in range(1, n + 1)]
elif values == "two":
    d = [rng.choice([0, top]) for i in range(n)]
elif values == "top":
    d = [0] * n
elif values == "lonely":
    d = [top] * n
    d[0] = 0
print(n)
print(*d)
for p, x, y in zip(up, low, high):
    print(p, x, y)
