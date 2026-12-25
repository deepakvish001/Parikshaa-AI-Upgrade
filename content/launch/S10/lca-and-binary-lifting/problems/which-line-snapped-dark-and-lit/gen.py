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


n, q, kind, mode = A[1], A[2], A[3], A[4]
par = [0, 0] + (parents(n, kind) if n > 1 else [])
print(n, q)
if n > 1:
    print(*par[2:])


def climb(x):
    for _ in range(rng.choice([0, 0, 1, 2, 4, 8])):
        x = max(1, par[x])
    return x


left = 60000
for t in range(q):
    room = left - 2 * (q - t - 1)
    if mode == "one":
        k, m = 1, 1
    elif mode == "pairs":
        k, m = 2, 1
    elif mode == "nolit":
        k, m = rng.randint(1, 3), 0
    elif mode == "big":
        k, m = 30000 // q, 30000 // q
    else:
        k, m = rng.randint(1, 4), rng.randint(0, 3)
    k = max(1, min(k, room))
    m = min(m, room - k)
    left -= k + m
    low = rng.randint(max(1, n // 2), n)
    if mode in ("near", "pairs", "one", "nolit", "big") and rng.random() < 0.85:
        dark = []
        for _ in range(k):
            x = low
            if n <= 100:
                under = [y for y in range(1, n + 1) if y == low or par[y] == low]
                x = rng.choice(under)
            dark.append(x if mode != "near" else rng.choice([x, x, low]))
        lit = [rng.randint(1, max(1, low - 1)) if rng.random() < 0.6 else climb(low) for _ in range(m)]
        if mode == "big":
            dark = [rng.randint(low, n) for _ in range(k)]
    else:
        dark = [rng.randint(1, n) for _ in range(k)]
        lit = [rng.randint(1, n) for _ in range(m)]
    print(k, m, *dark, *lit)
