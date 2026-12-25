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
if kind == "legs":
    par = [0, 0] + [max(1, i - 3) for i in range(2, n + 1)]
elif kind == "comb":
    par = [0, 0] + [max(1, i - 2) if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
else:
    par = [0, 0] + (parents(n, kind) if n > 1 else [])
print(n, q)
if n > 1:
    print(*par[2:])
kids = [0] * (n + 1)


def climb(x, limit):
    out = [x]
    while x > 1 and len(out) < limit:
        x = par[x]
        out.append(x)
    return out


left = 60000
for t in range(q):
    room = left - (q - t - 1)
    if mode == "three":
        k = 3
    elif mode == "pairs":
        k = rng.randint(2, 3)
    elif mode == "big":
        k = 60000 // q
    else:
        k = rng.randint(1, 6)
    k = max(1, min(k, room))
    left -= k
    if n <= 100:
        way = climb(rng.randint(1, n), n)
        other = climb(rng.randint(1, n), n)
        route = sorted(set(way) ^ set(other)) + [max(set(way) & set(other))]
        roll = rng.random()
        if roll < 0.4:
            poles = [rng.choice(route) for _ in range(k)]
        elif roll < 0.7:
            poles = [rng.choice(route) for _ in range(max(1, k - 1))] + [rng.choice(climb(route[-1], n))]
        else:
            poles = [rng.randint(1, n) for _ in range(k)]
    elif mode == "big":
        a, b = rng.randint(n // 2, n), rng.randint(n // 2, n)
        poles = []
        for _ in range(k):
            x = rng.choice([a, b])
            poles.append(x)
        poles[-1] = rng.choice([a, rng.randint(1, n)])
    else:
        poles = [rng.randint(1, n) for _ in range(k)]
    print(len(poles), *poles)
