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


n, q, kind, shape = A[1], A[2], A[3], A[4]
print(n, q)
steps = [1, 1, 2, 3]
if kind == "small":
    a = [rng.randint(1, 12) for _ in range(n)]
elif kind == "same":
    a = [rng.choice([6, 7])] * n
elif kind == "distinct":
    a = perm(n)
elif kind == "huge":
    a = [rng.randint(10**9 - 1000, 10**9) for _ in range(n)]
    steps = [1, 10**9 // max(1, n // 2), 10**9, 10**8]
elif kind == "tight":
    c0 = rng.randint(2, 9)
    a = [c0 * rng.randint(1, max(1, n // 2)) - rng.randint(0, 1) for _ in range(n)]
    steps = [c0, c0, c0 - 1]
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
    steps = [1, 10**9 // max(1, n), 10**6, 10**9]
print(*a)
if n > 1:
    print(*parents(n, shape))
for i in range(q):
    u, v = rng.randint(1, n), rng.randint(1, n)
    if shape == "path" and n > 1000:
        u, v = rng.randint(1, 100), rng.randint(n - 100, n)
    print(u, v, rng.choice(steps))
