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


n, kind, models = A[1], A[2], A[3]


def build(m):
    # a tree on 1..m as a list of parents of 2..m
    if m == 1:
        return []
    if kind == "line":
        return list(range(1, m))
    if kind == "star":
        return [1] * (m - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, m + 1)]
    return parents(m, "deep" if kind == "deep" else "random")


def colour(m):
    if models == "one":
        return [5] * m
    if models == "many":
        return arr(m, 1, 10**6)
    return arr(m, 1, 2)


if kind in ("copies", "mirror"):
    copies = 2 if kind == "mirror" else rng.choice([2, 3, 4])
    size = max(1, (n - 1) // copies if kind == "copies" else n // 2)
    kind = "random"
    up = build(size)
    col = colour(size)
    edges_list, c = [], []
    for k in range(copies):
        base = k * size
        edges_list += [(base + p, base + i + 2) for i, p in enumerate(up)]
        c += col
    total = copies * size
    if A[2] == "mirror":
        edges_list.append((1, size + 1))
    else:
        total += 1
        edges_list += [(total, k * size + 1) for k in range(copies)]
        c.append(colour(1)[0])
    if rng.random() < 0.35 and total > 2:
        at = rng.randrange(total)
        c[at] = c[at] % 10**6 + 1
elif kind == "spider":
    legs = rng.choice([3, 4, 5]) if n < 100 else 200
    length = max(1, (n - 1) // legs)
    col = colour(length)
    edges_list, c, total = [], [colour(1)[0]], 1
    for k in range(legs):
        prev = 1
        for j in range(length):
            total += 1
            edges_list.append((prev, total))
            prev = total
            c.append(col[j])
else:
    total = n
    edges_list = [(p, i + 2) for i, p in enumerate(build(n))]
    c = colour(n)
    if kind == "line" and models == "pal":
        half = arr((n + 1) // 2, 1, 3)
        c = half + half[: n // 2][::-1]
name = perm(total)
out = [0] * total
for i in range(total):
    out[name[i] - 1] = c[i]
edges_list = [(name[u - 1], name[v - 1]) for u, v in edges_list]
rng.shuffle(edges_list)
print(total)
print(*out)
for u, v in edges_list:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)
