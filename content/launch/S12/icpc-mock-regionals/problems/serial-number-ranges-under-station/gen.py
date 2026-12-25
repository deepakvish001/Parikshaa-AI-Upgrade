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


n, q, kind = A[1], A[2], A[3]
if kind == "star":
    par = [1] * (n - 1)
elif kind == "path":
    par = list(range(1, n))
elif kind == "comb":
    half = n // 2
    par = [i - 1 if i <= half else i - half for i in range(2, n + 1)]
else:
    par = parents(n, kind)
if kind in ("path", "binary"):
    serial = list(range(1, n + 1))
    if kind == "binary":
        rng.shuffle(serial)
else:
    serial = perm(n)
asks = []
for i in range(q):
    if rng.random() < 0.5 and i < q - 1:
        u = rng.randint(1, n)
        if rng.random() < 0.3:
            at = {s: j + 1 for j, s in enumerate(serial)} if n <= 100 else None
            v = at.get(serial[u - 1] + 1, u) if at else rng.randint(1, n)
        else:
            v = rng.randint(1, n)
        serial_u, serial_v = serial[u - 1], serial[v - 1]
        serial[u - 1], serial[v - 1] = serial_v, serial_u
        asks.append((1, u, v))
    else:
        v = 1 if rng.random() < 0.3 else rng.randint(1, n if rng.random() < 0.6 else max(1, n // 10))
        asks.append((2, v, 0))
# the input shows the serial numbers before any swap
for k, u, v in reversed(asks):
    if k == 1:
        serial[u - 1], serial[v - 1] = serial[v - 1], serial[u - 1]
if kind == "path" and n > 100:
    asks = [(2, 1 + (i % 3), 0) for i in range(q)]
print(n, len(asks))
print(*par)
print(*serial)
for a in asks:
    print(*a)
