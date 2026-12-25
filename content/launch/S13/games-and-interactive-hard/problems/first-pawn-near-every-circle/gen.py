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


n, kind = A[1], A[2]
if kind in ("random", "path", "star", "binary", "deep"):
    up = [0, 0] + parents(n, kind)
else:
    # "pairs", "pairs-long": pairs of neighbours hung on each other; "extra-3" (or -long): circle 1 has 3 more ends
    extra = int(kind.split("-")[1]) if kind.startswith("extra") else 0
    wide = 3 if kind.endswith("long") else n
    up = [0, 0]
    if kind.startswith("pairs"):
        up += [1]
    else:
        up += [1] * extra
    while len(up) - 1 < n:
        size = len(up) - 1
        up.append(rng.randint(max(1, size - wide), size))
        up.append(size + 1)
    up = up[:n + 1]
near = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    near[v].append(up[v])
    near[up[v]].append(v)
root = rng.randint(1, n)
name, seen, front, out = {root: 1}, 1, [(root, 0)], [0] * (n + 1)
while front:
    i = rng.randrange(len(front)) if kind != "path" else len(front) - 1
    front[i], front[-1] = front[-1], front[i]
    v, p = front.pop()
    if p:
        seen += 1
        name[v] = seen
        out[seen] = name[p]
    for w in near[v]:
        if w != p:
            front.append((w, v))
print(n)
if n > 1:
    print(*out[2:])
