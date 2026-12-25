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


n, kind = A[1], A[2]
shape, style = (kind.split("-") + ["mixed"])[:2]
if shape == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(1, n)]
else:
    up = parents(n, shape) if n > 1 else []
top = 12 if n <= 12 else 10**6
step = 3 if n <= 12 else 100
a = [rng.randint(0, top) for _ in range(n)]
w = [rng.randint(1, 4 if n <= 12 else 100) for _ in range(n)]
d = [rng.randint(0, step) for _ in range(n - 1)]
if style == "rising":
    a = sorted(a)
    d = [step] * (n - 1)
elif style == "falling":
    a = sorted(a, reverse=True)
    d = [0] * (n - 1)
elif style == "equal":
    a = [top] * n
    d = [step] * (n - 1)
elif style == "two":
    a = [rng.choice([0, top]) for _ in range(n)]
    w = [rng.choice([1, 100]) for _ in range(n)]
elif style == "huge":
    a = [0 if i < n // 2 else top for i in range(n)]
    w = [100] * n
    d = [step] * (n - 1)
elif style == "spring":
    a = [0] + [top] * (n - 1)
    w = [100] + [rng.randint(1, 100) for _ in range(n - 1)]
elif style == "flat":
    a = [rng.randint(0, 3) for _ in range(n)]
    d = [rng.randint(0, 1) for _ in range(n - 1)]
print(n)
print(*a)
print(*w)
if n > 1:
    print(*up)
    print(*d)
