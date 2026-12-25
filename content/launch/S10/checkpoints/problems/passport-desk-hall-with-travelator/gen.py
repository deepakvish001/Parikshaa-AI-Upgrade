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


n, shape, kind = A[1], A[2], A[3]
up = parents(n, shape) if n > 1 else []
label = [x + 1 for x in range(n)]
rng.shuffle(label)
roads = []
for i, u in enumerate(up):
    roads.append([u - 1, i + 1, rng.randint(1, 1000)])
people = [rng.randint(0, 100) for _ in range(n)]
rent = [0] * n
if kind == "rent":
    rent = [rng.randint(0, 100 * 1000 * n) for _ in range(n)]
elif kind == "bigrent":
    rent = [rng.randint(0, 10**12) for _ in range(n)]
elif kind == "nobody":
    people = [0] * n
    rent = [rng.randint(1, 5) for _ in range(n)]
elif kind == "flat":
    people = [1] * n
    for r in roads:
        r[2] = 1
elif kind == "tiny":
    people = [rng.randint(0, 2) for _ in range(n)]
    for r in roads:
        r[2] = rng.randint(1, 3)
    rent = [rng.randint(0, 2 * n) for _ in range(n)]
elif kind == "lighter":
    people = [100 if i < (n + 1) // 2 else 1 for i in range(n)]
    rent = [10**12] * n
    rent[n - 1] = 0
elif kind == "heavyroad":
    for r in roads:
        r[2] = rng.randint(1, 5)
    if roads:
        roads[rng.randint(len(roads) // 2, len(roads) - 1)][2] = 1000
    people = [rng.randint(50, 100) for _ in range(n)]
elif kind == "cheapend":
    rent = [10**12] * n
    for i in range(max(0, n - 3), n):
        rent[i] = rng.randint(0, 5)
p = [0] * n
c = [0] * n
for i in range(n):
    p[label[i] - 1] = people[i]
    c[label[i] - 1] = rent[i]
print(n)
print(*p)
print(*c)
rng.shuffle(roads)
for u, v, w in roads:
    if rng.random() < 0.5:
        u, v = v, u
    print(label[u], label[v], w)
