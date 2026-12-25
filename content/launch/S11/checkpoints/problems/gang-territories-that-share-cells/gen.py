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


n, m, kind = A[1], A[2], A[3]
small = kind.startswith("s_")
shape = "random"
if "path" in kind:
    shape = "path"
elif "star" in kind:
    shape = "star"
elif "deep" in kind:
    shape = "deep"
elif "binary" in kind:
    shape = "binary"
up = parents(n, shape) if n > 1 else []
label = list(range(1, n + 1))
rng.shuffle(label)
edge = [(label[p - 1], label[i + 1]) for i, p in enumerate(up)]
rng.shuffle(edge)
gangs = []
budget = 50000
if small:
    for _ in range(m):
        if "single" in kind:
            k = 1
        elif "pairs" in kind:
            k = min(2, n)
        else:
            k = rng.randint(1, min(n, 4))
        gangs.append(rng.sample(range(1, n + 1), k))
elif "single" in kind:
    gangs = [[rng.randint(1, n)] for _ in range(m)]
elif "same" in kind:
    gangs = [[label[0]] for _ in range(m)]
elif "one_big" in kind:
    gangs = [rng.sample(range(1, n + 1), min(n, 25000))]
    gangs += [[rng.randint(1, n)] for _ in range(m - 1)]
elif "ends" in kind:
    gangs = [[label[0], label[n - 1]] for _ in range(m)]
elif "far" in kind:
    half = n // 2
    for i in range(m):
        a, b = rng.randrange(half), rng.randrange(half)
        if i % 2:
            a, b = a + half, b + half
        gangs.append(list({label[a], label[b]}))
elif "short" in kind:
    for i in range(m):
        a = rng.randrange(n - 3)
        gangs.append([label[a], label[a + 2]])
else:
    k = max(1, budget // m)
    gangs = [rng.sample(range(1, n + 1), min(n, rng.randint(1, max(1, 2 * k - 1)))) for _ in range(m)]
    total = 0
    kept = []
    for g in gangs:
        if total + len(g) <= budget:
            kept.append(g)
            total += len(g)
    gangs = kept
print(n, len(gangs))
for e in edge:
    print(*e)
for g in gangs:
    print(len(g), *g)
