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


n, q, kind = A[1], A[2], A[3]
if kind == "comb":
    par = [max(1, i - 2) for i in range(2, n + 1)]
else:
    par = parents(n, kind)
print(n, q)
print(*par)
def near(v):
    return min(n, max(1, v + rng.randint(-3, 3)))
for _ in range(q):
    a, b = rng.randint(1, n), rng.randint(1, n)
    roll = rng.random()
    if kind == "path" and roll < 0.5:
        a, b = rng.randint(1, max(1, n // 50)), rng.randint(max(1, n - n // 50), n)
        if rng.random() < 0.5:
            a, b = b, a
    roll = rng.random()
    if roll < 0.3:
        c, d, s = b, a, rng.randint(0, 4)
    elif roll < 0.55:
        s = rng.randint(0, min(n, 6))
        c = max(1, a - s) if b >= a else min(n, a + s)
        d = near(b)
    elif roll < 0.75:
        c, d, s = near(b), near(a), rng.randint(0, min(n, 8))
    else:
        c, d, s = rng.randint(1, n), rng.randint(1, n), rng.randint(0, min(n, 5) if rng.random() < 0.7 else n)
    print(a, b, c, d, min(s, n))
