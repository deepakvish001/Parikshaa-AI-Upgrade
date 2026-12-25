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


n, k, kind = A[1], A[2], A[3]
if kind in ("star", "bigstar"):
    up = parents(n, "star")
elif kind in ("path", "bigpath", "ends"):
    up = parents(n, "path")
elif kind in ("deep", "binary"):
    up = parents(n, kind)
else:
    up = parents(n, "random")
names = list(range(1, n + 1))
rng.shuffle(names)
lanes = []
for i, p in enumerate(up):
    x, y = names[p - 1], names[i + 1]
    lanes.append((x, y) if rng.random() < 0.5 else (y, x))
near = [[] for _ in range(n + 1)]
for x, y in lanes:
    near[x].append(y)
    near[y].append(x)
def walk(s):
    dist = [-1] * (n + 1)
    dist[s] = 0
    queue = [s]
    for x in queue:
        for y in near[x]:
            if dist[y] < 0:
                dist[y] = dist[x] + 1
                queue.append(y)
    return dist
loot = rng.randrange(1, n + 1)
if kind == "ends":
    loot = names[n // 2]
dist = walk(loot)
if kind == "noise":
    tips = [(rng.randrange(1, n + 1), rng.randint(0, 3)) for _ in range(k)]
elif kind == "bigstar":
    centre = names[0]
    tips = [(centre, 1) for _ in range(k)]
elif kind == "ends":
    tips = [(names[0], dist[names[0]]), (names[-1], dist[names[-1]])]
    tips = [tips[i % 2] for i in range(k)]
else:
    tips = [(x, dist[x]) for x in (rng.randrange(1, n + 1) for _ in range(k))]
    if kind == "off":
        i = rng.randrange(k)
        x, d = tips[i]
        tips[i] = (x, max(0, d + rng.choice([-2, -1, 1, 2])))
    elif kind == "clash":
        x, d = tips[0]
        tips.append((x, d + 2))
        tips = tips[-k:] if k > 1 else tips[:1]
        rng.shuffle(tips)
    elif kind == "bigpath":
        i = rng.randrange(k)
        x, d = tips[i]
        tips[i] = (x, d)
print(n, len(tips))
for x, y in lanes:
    print(x, y)
for x, d in tips:
    print(x, min(d, n))
