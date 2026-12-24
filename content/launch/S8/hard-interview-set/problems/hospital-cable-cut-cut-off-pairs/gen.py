import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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


n, mode = A[1], A[2]
label = perm(n)
cables = []
kind = ["."] * n
if mode == "line":
    cables = [(label[i], label[i + 1]) for i in range(n - 1)]
    for i in range(n):
        kind[label[i] - 1] = "W" if i < n // 2 else "L"
else:
    ps = parents(n, "deep" if mode == "deep" else "random")
    for i, p in enumerate(ps):
        cables.append((label[p - 1], label[i + 1]))
    extra = {"tree": 0, "dense": n, "deep": n // 50, "some": n // 4, "double": 0}[mode]
    for _ in range(min(extra, 50000 - len(cables))):
        a, b = rng.sample(range(1, n + 1), 2)
        cables.append((a, b))
    if mode == "double":
        cables += [c for c in cables if rng.random() < 0.6]
    kind = [rng.choice("WL.") for _ in range(n)]
rng.shuffle(cables)
print(n, len(cables))
print("".join(kind))
for c in cables:
    print(*c)
