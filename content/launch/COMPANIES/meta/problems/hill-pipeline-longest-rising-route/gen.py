import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
left = [0] * (n + 1)
right = [0] * (n + 1)
par = [0] * (n + 1)
free = [1]
for v in range(2, n + 1):
    if kind in ("chain", "climb", "fall", "zig"):
        p = v - 1
    elif kind in ("full", "vee"):
        p = v // 2
    elif kind == "deep":
        p = free[-1 - rng.randrange(min(3, len(free)))]
    else:
        p = free[rng.randrange(len(free))]
    if left[p] == 0 and (right[p] != 0 or rng.random() < 0.5 or kind in ("full", "vee")):
        if kind in ("full", "vee") and v % 2 == 1:
            right[p] = v
        else:
            left[p] = v
    elif right[p] == 0:
        right[p] = v
    else:
        left[p] = v
    par[v] = p
    if left[p] and right[p] and p in free:
        free.remove(p) if len(free) < 50 else free.pop(free.index(p))
    free.append(v)
d = rng.randint(1, 3)
h = [0] * (n + 1)
for v in range(1, n + 1):
    base = h[par[v]] if v > 1 else 0
    h[v] = base + rng.randint(-3, 3)
if kind == "flat":
    h = [4] * (n + 1)
elif kind == "climb":
    h = list(range(n + 1))
    d = 1
elif kind == "fall":
    h = [n - i for i in range(n + 1)]
    d = 2000000000
elif kind == "zig":
    h = [i % 2 for i in range(n + 1)]
elif kind == "vee":
    d = 5
    depth = [0] * (n + 1)
    side = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[v // 2] + 1
        side[v] = side[v // 2] if v > 3 else (1 if v == 2 else -1)
        h[v] = side[v] * depth[v]
    h[1] = 0
elif kind == "huge":
    d = 2000000000
    h = [rng.choice((-10**9, 0, 10**9)) for _ in range(n + 1)]
print(n, d)
for v in range(1, n + 1):
    print(h[v], left[v], right[v])
