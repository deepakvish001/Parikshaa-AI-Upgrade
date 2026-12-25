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


kind, n, shape, k = A[1], A[2], A[3], A[4]
if kind == "small":
    c = arr(n, 1, 9)
elif kind == "equal":
    c = [rng.choice([1, 5, 10**9])] * n
elif kind == "two":
    c = [rng.choice([1, 100]) for _ in range(n)]
elif kind == "big":
    c = arr(n, 1, 10**9)
elif kind == "dear":
    c = arr(n, 9 * 10**8, 10**9)
else:
    c = [rng.randint(1, 3) if i % 2 else rng.randint(10, 30) for i in range(n)]
label = [i + 1 for i in range(n)]
rng.shuffle(label)
links = []
if n > 1:
    if shape == "broom":
        up = [i + 1 for i in range(n // 2)] + [n // 2 + 1] * (n - 1 - n // 2)
    else:
        up = parents(n, shape)
    for i, p in enumerate(up):
        pair = [label[i + 1], label[p - 1]]
        rng.shuffle(pair)
        links.append(pair)
    rng.shuffle(links)
price = [0] * n
for i in range(n):
    price[label[i] - 1] = c[i]
print(n, min(k, n))
print(*price)
for a, b in links:
    print(a, b)
