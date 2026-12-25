import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
n = 1 if kind == "one" else 100 if kind in ("long", "nest") else rng.randint(2, 6)
print(n, q)
for _ in range(n):
    op = rng.choice(["add", "mul", "sub", "cap", "div"])
    if op == "div":
        v = rng.randint(1, 4)
    elif op == "cap":
        v = rng.randint(500, 1000)
    else:
        v = rng.randint(1, 1000 if kind != "tiny" else 5)
    print(op, v)
size = [1] * n
for i in range(q):
    k = rng.randint(0, 4)
    if kind == "long":
        k = 50
    if kind == "empty":
        k = rng.choice([0, 0, 1, 2])
    parts = []
    total = 0
    for j in range(k):
        if kind == "nest" and len(size) > n and j == 0:
            p = len(size) - 1
        elif kind == "long":
            p = rng.randrange(n)
        else:
            p = rng.randrange(len(size))
        if total + size[p] > 1000:
            continue
        total += size[p]
        parts.append(p)
    size.append(total)
    t = 10 if kind in ("long", "nest", "many") else rng.randint(1, 3)
    print(rng.choice("PC"), len(parts), *parts, t, *[rng.randint(0, 10000) for _ in range(t)])
