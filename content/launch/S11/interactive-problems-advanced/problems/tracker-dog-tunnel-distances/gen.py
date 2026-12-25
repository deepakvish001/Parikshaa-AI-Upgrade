import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, where = A[1], A[2], A[3]
up = []
if kind == "path":
    up = list(range(1, n))
elif kind == "perfect":
    up = [i // 2 for i in range(2, n + 1)]
elif kind in ("comb", "combfirst"):
    spine = 1
    i = 2
    while i <= n:
        if i + 1 <= n:
            up += [spine, spine]
            spine = i + 1 if kind == "comb" else i
            i += 2
        else:
            up.append(spine)
            i += 1
else:
    free = [1, 1]
    for i in range(2, n + 1):
        if kind == "deep":
            j = rng.randrange(max(0, len(free) - 3), len(free))
        else:
            j = rng.randrange(len(free))
        free[j], free[-1] = free[-1], free[j]
        up.append(free.pop())
        free += [i, i]
depth = [0] * (n + 1)
for i in range(2, n + 1):
    depth[i] = depth[up[i - 2]] + 1
if where == "root":
    s = 1
elif where == "deepest":
    s = max(range(1, n + 1), key=lambda v: (depth[v], v))
elif where == "last":
    s = n
elif where == "side":
    has = set(up)
    leaves = [v for v in range(1, n + 1) if v not in has]
    middle = max(depth) // 2
    s = min(leaves, key=lambda v: (abs(depth[v] - middle), v))
else:
    s = rng.randint(1, n)
print(n, s)
if n > 1:
    print(*up)
