import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
left = [0] * (n + 1)
right = [0] * (n + 1)
shape = kind.split("-")[0]
cut = kind.split("-")[1]


def put(p, side, child):
    (left if side == 0 else right)[p] = child


if shape in ("random", "full"):
    free = [(1, 0), (1, 1)]
    for i in range(2, n + 1):
        p, s = free.pop(0 if shape == "full" else rng.randrange(len(free)))
        put(p, s, i)
        free += [(i, 0), (i, 1)]
elif shape in ("left", "right", "path", "zig"):
    for i in range(2, n + 1):
        put(i - 1, {"left": 0, "right": 1, "zig": i % 2}.get(shape, rng.randrange(2)), i)
else:
    for i in range(2, n + 1):
        if i % 2 == 0:
            put(i - 1 if i == 2 else i - 2, 0, i)
        else:
            put(i - 2, 1, i)
name = [0, 1] + rng.sample(range(2, n + 1), n - 1)
lines = [None] * (n + 1)
for u in range(1, n + 1):
    lines[name[u]] = f"{name[left[u]]} {name[right[u]]}"
depth = [0] * (n + 1)
order = [1]
for u in order:
    for v in (left[u], right[u]):
        if v:
            depth[v] = depth[u] + 1
            order.append(v)
if cut == "none":
    gone = []
elif cut == "all":
    gone = list(range(1, n + 1))
elif cut == "top":
    gone = [1]
elif cut == "half":
    gone = rng.sample(range(1, n + 1), n // 2)
elif cut == "few":
    gone = rng.sample(range(1, n + 1), max(1, n // 10))
elif cut == "rows":
    gone = [name[u] for u in range(1, n + 1) if depth[u] % 2 == 0]
elif cut == "leaves":
    gone = [name[u] for u in range(1, n + 1) if not left[u] and not right[u]]
else:
    gone = [name[u] for u in range(1, n + 1) if left[u] or right[u]]
rng.shuffle(gone)
print(n)
print("\n".join(lines[1:]))
print(len(gone))
if gone:
    print(*gone)
