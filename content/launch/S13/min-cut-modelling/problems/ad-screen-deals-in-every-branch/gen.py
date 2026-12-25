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


n, m, topc, topp, tree, kind = A[1], A[2], A[3], A[4], A[5], A[6]
if tree == "comb":
    up = [0, 0] + [i - 1 if i % 2 == 0 else max(1, i - 2) for i in range(2, n + 1)]
elif tree == "legs":
    # a few long lines that meet at the centre
    up = [0, 0] + [max(1, i - 5) for i in range(2, n + 1)]
else:
    up = [0, 0] + (list(parents(n, tree)) if n > 1 else [])
depth = [0] * (n + 1)
for i in range(2, n + 1):
    depth[i] = depth[up[i]] + 1
jump = [up]
while len(jump) < 16:
    last = jump[-1]
    jump.append([last[y] for y in last])


def climb(v, k):
    for b in range(16):
        if k >> b & 1:
            v = jump[b][v]
    return v


cost = [rng.randint(0, topc) for _ in range(n)]
deals = []
low = [i for i in range(1, n + 1) if i > n - max(1, n // 5)]
for i in range(m):
    v = rng.randint(1, n)
    p = rng.randint(1, topp)
    if kind == "any":
        u = climb(v, rng.randint(0, depth[v]))
    elif kind == "short":
        u = climb(v, rng.randint(0, min(depth[v], 3)))
    elif kind == "centre":
        v = rng.choice(low)
        u = 1 if rng.randint(0, 3) else climb(v, rng.randint(0, depth[v]))
    elif kind == "own":
        u = v
    elif kind == "last":
        # every deal starts at the last station, the big payments end near the centre
        v = n
        k = rng.randint(0, depth[v])
        u = climb(v, k)
        p = max(1, min(topp, topp * (k + 1) // (depth[v] + 1) + rng.randint(-2, 2)))
    elif kind == "split":
        # big payments end soon, small ones go far
        k = rng.randint(0, depth[v])
        u = climb(v, k)
        p = max(1, min(topp, topp * (depth[v] - k + 1) // (depth[v] + 1) + rng.randint(-2, 2)))
    elif kind == "all":
        v, u, p = n, 1, topp
    deals.append((v, u, p))
print(n, m)
if n > 1:
    print(*up[2:])
print(*cost)
for d in deals:
    print(*d)
