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


n, kind, prices = A[1], A[2], A[3]
big = 10**6
if kind == "spider":
    up = []
    for v in range(2, n + 1):
        up.append(1 if v % 3 == 2 else v - 1)
elif kind == "broom":
    half = n // 2
    up = [v - 1 if v <= half else max(1, half) for v in range(2, n + 1)]
elif kind == "comb":
    up = [v - 2 if v % 2 else max(1, v - 1) for v in range(2, n + 1)]
    up = [max(1, u) for u in up]
else:
    up = parents(n, kind)
label = list(range(1, n + 1))
rng.shuffle(label)
if prices == "small":
    p = arr(n, 1, 9)
    q = arr(n, 1, 14)
elif prices == "random":
    p = arr(n, 1, big)
    q = arr(n, 1, big)
elif prices == "bigger":
    p = [rng.randint(10, 14) for _ in range(n)]
    q = [rng.randint(15, 24) for _ in range(n)]
elif prices == "cheapbig":
    p = arr(n, 20, 40)
    q = [rng.randint(1, 60) if rng.random() < 0.3 else 1000 for _ in range(n)]
elif prices == "equal":
    p = [7] * n
    q = [12] * n
elif prices == "huge":
    p = arr(n, big - 1000, big)
    q = arr(n, big - 1000, big)
else:
    p = [1 if rng.random() < 0.3 else 100 for _ in range(n)]
    q = [rng.randint(50, 150) for _ in range(n)]
print(n)
print(*p)
print(*q)
for v, u in enumerate(up, 2):
    a, b = label[u - 1], label[v - 1]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
