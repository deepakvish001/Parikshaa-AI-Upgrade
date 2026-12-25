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


mode = A[1]
if mode == 0:
    n = rng.randint(1, 9)
    r = rng.choice([0, 1, 1, 2, 2, 3])
    r = min(r, n)
    kind = rng.choice(["random", "deep", "path", "binary"])
    pb, ph = rng.choice([0.6, 0.9]), rng.choice([0.0, 0.2])
elif mode == 1:
    n = 100000
    r = rng.randint(1, 6)
    kind = rng.choice(["random", "deep", "binary"])
    pb, ph = 0.7, 0.01
else:
    n = 100000
    r = 1
    kind = "path"
    pb, ph = 1.0, 0.0
print(n, r)
if n > 1:
    print(*parents(n, kind))
print("".join("1" if rng.random() < pb else "0" for _ in range(n)))
print("".join("1" if rng.random() < ph else "0" for _ in range(n)))
