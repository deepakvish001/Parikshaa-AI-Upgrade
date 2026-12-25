import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
left, right = [0] * n, [0] * n

def put(p, side, v):
    (left if side == 0 else right)[p] = v

if kind == "zig":
    for v in range(1, n):
        put(v - 1, v % 2, v)
elif kind == "zigright":
    for v in range(1, n):
        put(v - 1, (v + 1) % 2, v)
elif kind == "straight":
    for v in range(1, n):
        put(v - 1, 0, v)
elif kind == "complete":
    for v in range(1, n):
        put((v - 1) // 2, (v - 1) % 2, v)
elif kind == "late":
    half = n // 2
    for v in range(1, half):
        put(v - 1, 0, v)
    for v in range(half, n):
        put(v - 1, 0 if (v - half) % 2 == 0 else 1, v)
elif kind == "blocks":
    side = 0
    for v in range(1, n):
        side = side if rng.random() < 0.1 else 1 - side
        put(v - 1, side, v)
elif kind == "comb":
    spine = 0
    v = 1
    while v < n:
        put(spine, 0, v)
        nxt = v
        v += 1
        if v < n:
            put(spine, 1, v)
            v += 1
        spine = nxt
else:
    free = [(0, 0), (0, 1)]
    for v in range(1, n):
        if kind == "deep":
            i = rng.randrange(max(0, len(free) - 3), len(free))
        else:
            i = rng.randrange(len(free))
        free[i], free[-1] = free[-1], free[i]
        p, side = free.pop()
        put(p, side, v)
        free.append((v, 0))
        free.append((v, 1))
rest = list(range(2, n + 1))
rng.shuffle(rest)
name = [1] + rest
rows = [None] * n
for v in range(n):
    l = name[left[v]] if left[v] else 0
    r = name[right[v]] if right[v] else 0
    rows[name[v] - 1] = f"{l} {r}"
print(n)
print("\n".join(rows))
