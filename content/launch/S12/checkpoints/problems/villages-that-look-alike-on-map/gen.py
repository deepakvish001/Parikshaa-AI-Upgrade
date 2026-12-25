import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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
if kind == "random":
    up = parents(n, "random")
elif kind == "path":
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "binary":
    up = [i // 2 for i in range(2, n + 1)]
elif kind == "deep":
    up = parents(n, "deep")
elif kind == "mirror":
    # two copies of one random tree joined at their roots
    half = n // 2
    base = [rng.randint(max(1, i - 3), i - 1) for i in range(2, half + 1)]
    up = base + [1] + [p + half for p in base]
    while len(up) < n - 1:
        up.append(rng.randint(1, len(up) + 1))
elif kind == "nearmirror":
    half = n // 2
    base = [rng.randint(1, i - 1) for i in range(2, half + 1)]
    other = list(base)
    if other:
        i = rng.randrange(len(other))
        other[i] = rng.randint(1, i + 1)
    up = base + [1] + [p + half for p in other]
    while len(up) < n - 1:
        up.append(rng.randint(1, len(up) + 1))
elif kind == "copies":
    # several equal branches under one village
    size = rng.randint(2, 4) if n < 100 else rng.randint(20, 200)
    base = [rng.randint(1, i - 1) for i in range(2, size + 1)]
    up = []
    first = 2
    while first + size - 1 <= n:
        up.append(1)
        up += [first + p - 1 for p in base]
        first += size
    while len(up) < n - 1:
        up.append(1)
elif kind == "arms":
    # arms of a few different lengths from one hub
    up = []
    i = 2
    while i <= n:
        length = min(rng.choice([1, 2, 2, 3, 5]), n - i + 1)
        up.append(1)
        for j in range(1, length):
            up.append(i + j - 1)
        i += length
elif kind == "caterpillar":
    spine = max(1, n // 2)
    up = list(range(1, spine)) + [1 + (i % spine) for i in range(n - spine)]
label = perm(n)
roads = [(label[p - 1], label[i + 1]) for i, p in enumerate(up[: n - 1])]
rng.shuffle(roads)
print(n)
for a, b in roads:
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
