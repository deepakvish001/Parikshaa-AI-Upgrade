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


kind, top, mode = A[1], A[2], A[3]
n = top if A[4] == "max" else rng.randint(2 if top > 1 else 1, top)
q = top if A[4] == "max" else rng.randint(1, top)
if kind == "broom":
    half = n // 2
    p = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "two":
    p = [1 if i <= 3 else i - 2 for i in range(2, n + 1)]
else:
    p = parents(n, kind) if n > 1 else []
big = 100000
if mode == "small":
    limit = [rng.randint(0, 5) for _ in range(n)]
    xs = lambda: rng.randint(0, 6)
elif mode == "headonly":
    limit = [big] + [rng.randint(0, 3) for _ in range(n - 1)]
    xs = lambda: rng.choice([big, big, 4, 1])
elif mode == "none":
    limit = [rng.randint(0, 9) for _ in range(n)]
    xs = lambda: rng.choice([big, big, 10, 9])
elif mode == "rising":
    limit = [min(big, i) for i in range(1, n + 1)]
    xs = lambda: rng.randint(0, min(big, n + 1))
elif mode == "spikes":
    limit = [rng.randint(0, 100) for _ in range(n)]
    for _ in range(max(1, n // 20)):
        limit[rng.randrange(n)] = rng.randint(1000, big)
    xs = lambda: rng.choice([rng.randint(101, big), 1000, 101])
else:
    limit = [rng.randint(0, big) for _ in range(n)]
    xs = lambda: rng.randint(0, big)
print(n, q)
print(*limit)
print(*p)
deep = max(1, n - n // 10)
for _ in range(q):
    if A[4] == "max" and kind in ("path", "broom", "two"):
        a, b = rng.randint(deep, n), rng.randint(deep, n)
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    if rng.random() < 0.05:
        b = a
    print(a, b, xs())
