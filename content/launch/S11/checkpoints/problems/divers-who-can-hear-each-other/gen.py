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


n, kind, reach = A[1], A[2], A[3]
if kind == "path":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(1, n)]
elif kind == "arms":
    up = [1 if (i - 1) % 200 == 0 else i for i in range(1, n)]
else:
    up = parents(n, kind)
if reach == "full":
    r = [n] * n
elif reach == "zero":
    r = [0] * n
elif reach == "one":
    r = [rng.randint(0, 1) for _ in range(n)]
elif reach == "small":
    r = [rng.randint(0, min(n, 4)) for _ in range(n)]
elif reach == "two":
    r = [rng.choice([1, n]) for _ in range(n)]
elif reach == "half":
    r = [n // 2] * n
else:
    r = [rng.randint(0, n) for _ in range(n)]
label = list(range(1, n + 1))
rng.shuffle(label)
reaches = [0] * n
for i in range(n):
    reaches[label[i] - 1] = r[i]
print(n)
print(*reaches)
edges_out = []
for i, p in enumerate(up):
    x, y = label[p - 1], label[i + 1]
    if rng.random() < 0.5:
        x, y = y, x
    edges_out.append((x, y))
rng.shuffle(edges_out)
for x, y in edges_out:
    print(x, y)
