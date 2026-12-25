import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, D, kind = A[1], A[2], A[3], A[4]
lanes = []
def stretch():
    l, r = rng.randrange(1, D + 1), rng.randrange(1, D + 1)
    return min(l, r), max(l, r)
def pair():
    u = rng.randrange(1, n + 1)
    v = rng.randrange(1, n)
    return u, v + (v >= u)
if n == 1:
    m = 0
if kind == "random":
    for _ in range(m):
        lanes.append((*pair(), *stretch()))
elif kind == "short":
    for _ in range(m):
        l = rng.randrange(1, D + 1)
        lanes.append((*pair(), l, min(D, l + rng.randrange(0, max(1, D // 8) + 1))))
elif kind == "long":
    for _ in range(m):
        lanes.append((*pair(), rng.randrange(1, max(1, D // 8) + 1), D - rng.randrange(0, max(1, D // 8))))
elif kind == "path":
    for i in range(m):
        k = i % (n - 1) + 1
        lanes.append((k, k + 1, *stretch()))
elif kind == "chain":
    for i in range(m):
        k = i % (n - 1) + 1
        lanes.append((k + 1, k, 1, D))
    rng.shuffle(lanes)
elif kind == "star":
    for i in range(m):
        k = i % (n - 1) + 2
        lanes.append((1, k, *stretch()))
elif kind == "late":
    far = max(2, n // 2)
    for i in range(m):
        if i < m - max(1, m // 10):
            k = rng.randrange(2, n)
            lanes.append((k, k + 1, 1, D))
        else:
            l = rng.randrange(max(1, D // 2), D + 1)
            lanes.append((1, rng.randrange(2, n + 1), l, l))
elif kind == "cycles":
    group = min(n, 6)
    for i in range(m):
        u = rng.randrange(1, group + 1)
        v = rng.randrange(1, group)
        lanes.append((u, v + (v >= u), *stretch()))
else:
    for i in range(m):
        a = rng.randrange(2, n + 1)
        lanes.append((1, a, 1, 1) if i % 2 else (a, a % n + 1, *stretch()))
print(n, len(lanes), D)
for row in lanes:
    print(*row)
