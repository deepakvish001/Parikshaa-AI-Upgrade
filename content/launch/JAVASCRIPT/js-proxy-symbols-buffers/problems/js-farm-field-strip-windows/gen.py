import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
sizes = [n]
def water():
    if kind == "half":
        return rng.randint(-8, 8) + 0.5
    if kind == "big":
        return rng.choice([-1000, -256, -255, 255, 256, 1000, 100])
    return rng.randint(-200, 400) / 2
def num(v):
    return int(v) if v == int(v) else v
for _ in range(q):
    op = rng.choice(["SUB", "COPY", "SET", "SET", "GET", "HAS", "WATER", "WATER", "SHOW", "TAG", "LAND"])
    if kind == "views" and rng.random() < 0.3:
        op = "SUB"
    h = rng.randint(1, len(sizes))
    if kind == "views" and rng.random() < 0.6:
        h = rng.randint(max(1, len(sizes) - 3), len(sizes))
    size = sizes[h - 1]
    k = rng.randint(-size - 2, size + 1)
    if kind == "edge":
        k = rng.choice([-size - 1, -size, -1, 0, size - 1, size, 200, -200])
    k = max(-200, min(200, k))
    if op == "SUB":
        a, b = rng.randint(-size - 2, size + 2), rng.randint(-size - 2, size + 2)
        if rng.random() < 0.6 and size:
            a, b = rng.randint(0, size // 2), rng.randint(size // 2, size)
        start, stop, _u = slice(a, b).indices(size)
        sizes.append(max(0, stop - start))
        print("SUB", h, a, b)
    elif op == "COPY":
        sizes.append(size)
        print("COPY", h)
    elif op == "SET":
        print("SET", h, k, num(water()))
    elif op in ("GET", "HAS"):
        print(op, h, k)
    elif op == "WATER":
        print("WATER", h, num(water()))
    elif op == "LAND":
        print("LAND")
    else:
        print(op, h)
