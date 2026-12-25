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


n, q, shape, kind = A[1], A[2], A[3], A[4]
if shape == "broom":
    h = max(1, n // 2)
    par = list(range(1, h)) + [max(1, h // 2)] * (n - h)
elif shape == "comb":
    par = []
    for i in range(2, n + 1):
        par.append(i - 2 if i % 2 else max(1, i - 2))
    par = [max(1, p) for p in par]
else:
    par = list(parents(n, shape)) if n > 1 else []
degree = [0] * (n + 1)
for i, p in enumerate(par):
    degree[p] += 1
    degree[i + 2] += 1
hub = max(range(1, n + 1), key=lambda v: degree[v])
ops = []


def node():
    return rng.randint(1, n)


for k in range(q - 1):
    if kind == "mix":
        if rng.random() < 0.5:
            ops.append(f"1 {node()} {node()} {rng.randint(1, 10000)}")
        else:
            ops.append(f"2 {node()}")
    elif kind == "small":
        if rng.random() < 0.5:
            ops.append(f"1 {node()} {node()} {rng.randint(1, 2)}")
        else:
            ops.append(f"2 {node()}")
    else:
        if k % 2 == 0:
            a = rng.randint(1, max(1, n // 20))
            b = rng.randint(max(1, n // 2 - n // 20), max(1, n // 2))
            if shape == "star":
                a, b = node(), node()
            ops.append(f"1 {a} {b} 10000")
        else:
            ops.append(f"2 {hub if rng.random() < 0.8 else node()}")
ops.append(f"2 {hub}")
print(n, len(ops))
if n > 1:
    print(*par)
print("\n".join(ops))
