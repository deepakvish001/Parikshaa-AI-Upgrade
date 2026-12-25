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


n, q, kind = A[1], A[2], A[3]
if kind == "comb":
    par = [max(1, i - 2) for i in range(2, n + 1)]
else:
    par = parents(n, kind)
full = [0, 0] + par
kids = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    kids[full[i]].append(i)
tin = [0] * (n + 1)
out = [0] * (n + 1)
order = []
stack = [1]
while stack:
    s = stack.pop()
    tin[s] = len(order)
    order.append(s)
    stack.extend(kids[s])
size = [1] * (n + 1)
for i in range(n, 1, -1):
    size[full[i]] += size[i]
for i in range(1, n + 1):
    out[i] = tin[i] + size[i]
print(n, q)
print(*par)
def inside(x):
    return order[rng.randrange(tin[x], out[x])]
def outside(x):
    j = rng.randrange(0, n - size[x])
    if j >= tin[x]:
        j += size[x]
    return order[j]
for _ in range(q):
    x = rng.randint(2, n)
    if kind in ("path", "comb") and rng.random() < 0.7:
        x = rng.randint(max(2, n // 3), max(2, 2 * n // 3))
    roll = rng.random()
    if roll < 0.75:
        a, b = inside(x), outside(x)
        if rng.random() < 0.5:
            a, b = b, a
    elif roll < 0.85:
        a, b = x, full[x]
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    roll = rng.random()
    if roll < 0.7:
        u, v = inside(x), outside(x)
        if rng.random() < 0.5:
            u, v = v, u
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
    if kind == "path" and rng.random() < 0.5:
        u, v = 1, n
    top = min(n, 2 * n // 3 if kind == "path" else 12)
    k = rng.randint(0, top) if rng.random() < 0.85 else rng.randint(0, n)
    print(x, a, b, u, v, k)
