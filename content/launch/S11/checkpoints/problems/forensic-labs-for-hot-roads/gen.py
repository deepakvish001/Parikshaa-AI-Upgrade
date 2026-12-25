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
B = 10**9
if kind in ("star", "path", "deep", "binary"):
    up = parents(n, kind)
elif kind in ("growpath", "shrinkpath", "bigpath", "equalpath"):
    up = parents(n, "path")
elif kind in ("comb",):
    up = [max(1, i - 1) if i <= n // 2 + 1 else i - n // 2 for i in range(2, n + 1)]
else:
    up = parents(n, "random")
names = list(range(1, n + 1))
rng.shuffle(names)
if kind in ("small", "ties", "dense"):
    heat = lambda i: rng.randint(1, 3 if kind == "ties" else 20)
elif kind in ("equal", "equalpath"):
    heat = lambda i: B
elif kind == "growpath":
    heat = lambda i: 30000 * i
elif kind == "shrinkpath":
    heat = lambda i: 30000 * (n - i)
elif kind in ("bigpath", "bigstar"):
    heat = lambda i: B - rng.randint(0, 5)
else:
    heat = lambda i: rng.randint(1, B)
roads = [(names[p - 1], names[i + 1], heat(i + 1)) for i, p in enumerate(up)]
if kind == "far":
    roads = [(x, y, B if rng.random() < 0.1 else rng.randint(1, 100)) for x, y, _ in roads]
extra = 0
if kind in ("dense", "ties", "random", "extra", "far"):
    extra = rng.randint(0, n) if n <= 100 else 35000 - len(roads)
for _ in range(extra):
    roads.append((rng.randint(1, n), rng.randint(1, n), rng.randint(1, 3 if kind == "ties" else 20 if n <= 100 else B)))
rng.shuffle(roads)
print(n, len(roads))
for x, y, t in roads:
    print(x, y, t)
