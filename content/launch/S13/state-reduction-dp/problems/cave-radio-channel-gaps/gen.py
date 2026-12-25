import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, shape, wide, hungry = A[1], A[2], A[3], A[4]
top = 10**5
if shape == "legs":
    r = max(1, int(n ** 0.5))
    up = [i - 1 if i <= r else i - r for i in range(2, n + 1)]
elif shape == "hubs":
    r = max(1, int(n ** 0.5))
    up = [max(1, i // 2) if i <= r else rng.randint(1, r) for i in range(2, n + 1)]
elif shape == "order":
    # a tree whose caves with many tunnels hold caves with many tunnels
    up, size = [], 1
    while size < n:
        for i in range(1, size + 1):
            if size + i <= n:
                up.append(i)
        size *= 2
elif shape == "double":
    # two stars joined by one tunnel
    up = [1] + [1 + i % 2 for i in range(3, n + 1)]
    up = up[:n - 1]
else:
    up = parents(n, shape)
m = n - 1
if wide == "ones":
    gaps = [1] * m
elif wide == "twos":
    gaps = [2] * m
elif wide == "small":
    gaps = arr(m, 1, 3)
elif wide == "one-big":
    gaps = [1] * m
    if m:
        gaps[rng.randrange(m)] = top - m + 1
elif wide == "some-big":
    gaps = [1] * m
    for _ in range(min(m, 12)):
        gaps[rng.randrange(m)] = (top - m) // 13 + 1
elif wide == "wide":
    gaps = arr(m, 1, 12)
else:
    gaps = arr(m, 1, 6)
total = sum(gaps)
while total > top:
    i = rng.randrange(m)
    total -= gaps[i] - max(1, gaps[i] // 2)
    gaps[i] = max(1, gaps[i] // 2)
deg = [0] * (n + 1)
for i, p in enumerate(up):
    deg[p] += 1
    deg[i + 2] += 1
if hungry == "equal":
    power = [5] * n
elif hungry == "small":
    power = arr(n, 1, 5)
elif hungry == "hubs":
    power = [min(10**6, 2 * deg[i] + rng.randint(0, 2)) for i in range(1, n + 1)]
elif hungry == "leaves":
    power = [rng.randint(6, 9) if deg[i] <= 1 else rng.randint(1, 4) for i in range(1, n + 1)]
elif hungry == "max":
    power = [10**6] * n
elif hungry == "close":
    # a cave needs about as much as all its tunnels together
    power = [max(1, min(10**6, 3 * deg[i] + rng.randint(-2, 2))) for i in range(1, n + 1)]
else:
    power = arr(n, 1, 10**6)
name = perm(n)
print(n)
row = [0] * n
for i in range(n):
    row[name[i] - 1] = power[i]
print(*row)
out = [(name[i + 1], name[p - 1], g) for i, (p, g) in enumerate(zip(up, gaps))]
rng.shuffle(out)
for u, v, g in out:
    print(*((u, v, g) if rng.random() < 0.5 else (v, u, g)))
