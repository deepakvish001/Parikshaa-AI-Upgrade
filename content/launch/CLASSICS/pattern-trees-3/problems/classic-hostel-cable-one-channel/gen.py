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


n, q, kind, mode = A[1], A[2], A[3], A[4]
shape = {"path": "path", "arms": "path", "star": "star", "deep": "deep", "binary": "binary", "random": "random"}[kind]
par = parents(n, shape) if n > 1 else []
half = n // 2
if kind == "arms":
    par = [1 if i == half + 1 else i - 1 for i in range(2, n + 1)]
lab = [0] + perm(n)
if kind == "arms":
    at = lab.index(1)
    lab[at], lab[1] = lab[1], 1
p, r = rng.sample(range(27, 41), 2)
edges_out = []
for i in range(2, n + 1):
    if mode == "same":
        c = p
    elif mode == "two":
        c = rng.choice([p, r])
    elif mode == "high":
        c = rng.randint(37, 40)
    elif mode == "all":
        c = rng.randint(1, 40)
    elif mode == "cycle":
        c = i % 40 + 1
    else:
        side = p if i <= half + 0 else r
        c = side if rng.random() < 0.8 else rng.randint(1, 40)
    a, b = lab[i], lab[par[i - 2]]
    if rng.random() < 0.5:
        a, b = b, a
    edges_out.append((a, b, c))
rng.shuffle(edges_out)
print(n, q)
for e in edges_out:
    print(*e)
tail = max(1, n // 8)
for _ in range(q):
    x = rng.random()
    if x < 0.55:
        if kind == "arms":
            i = max(1, half - rng.randint(0, tail))
            j = max(1, n - rng.randint(0, tail))
        else:
            i = rng.randint(1, tail)
            j = n - rng.randint(0, tail - 1)
    elif x < 0.75:
        i, j = rng.randint(1, n), rng.randint(1, n)
    elif x < 0.92:
        i = rng.randint(1, n)
        j = i
        for _ in range(rng.randint(1, 30)):
            if j > 1:
                j = par[j - 2]
    else:
        i = rng.randint(1, n)
        j = i
    if rng.random() < 0.5:
        i, j = j, i
    print(lab[i], lab[j])
