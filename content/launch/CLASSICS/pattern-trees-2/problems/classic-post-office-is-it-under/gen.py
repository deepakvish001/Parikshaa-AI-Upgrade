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


n, q, shape, mode = A[1], A[2], A[3], A[4]
label = list(range(2, n + 1))
if mode != "ordered":
    rng.shuffle(label)
label = [0, 1] + label
up = [0] * (n + 1)
if shape == "sidechain":
    long = max(1, n - 50)
    for i in range(2, n + 1):
        up[label[i]] = label[i - 1] if i <= long else 1
elif n > 1:
    for i, p in enumerate(parents(n, shape)):
        up[label[i + 2]] = label[p]
print(n, q)
if n > 1:
    print(*up[2:])
for _ in range(q):
    if mode == "deepmiss":
        long = max(1, n - 50)
        u = label[rng.randint(long + 1, n)]
        v = label[rng.randint(long - 100, long)]
    else:
        v = rng.randint(1, n)
        u = v
        for _ in range(rng.randint(0, 6)):
            u = up[u] or u
        pick = rng.randint(1, 10)
        if pick == 1:
            u = v
        elif pick <= 3:
            u, v = v, u
        elif pick <= 6:
            u = rng.randint(1, n)
    print(u, v)
