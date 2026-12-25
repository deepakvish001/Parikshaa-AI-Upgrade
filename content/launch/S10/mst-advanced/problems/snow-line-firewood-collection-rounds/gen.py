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


n, m, q, shape, mode, top = A[1], A[2], A[3], A[4], A[5], A[6]
name = list(range(1, n + 1))
rng.shuffle(name)
roads = []
up = parents(n, shape) if n > 1 else []
for i, p in enumerate(up[:m]):
    if mode == "rise":
        w = 1 + i * top // n
    elif mode == "flat":
        w = 1
    elif mode == "fall":
        w = min(top, 1 + (n - i) * top // n)
    else:
        w = rng.randint(1, top)
    roads.append((name[p - 1], name[i + 1], w))
while len(roads) < m and n > 1:
    a, b = rng.sample(name, 2)
    roads.append((a, b, top if mode in ("flat", "rise", "fall") else rng.randint(1, top)))
rng.shuffle(roads)
print(n, len(roads), q)
big = 10**9 if mode in ("big", "flat", "rise") else top
print(*[0 if rng.random() < 0.15 else (big if mode in ("big", "flat", "rise") else rng.randint(0, big)) for _ in range(n)])
for r in roads:
    print(*r)
for i in range(q):
    x = rng.randint(1, n)
    add = rng.random() < 0.4 and i < q - 1
    if add:
        print(1, x, big if mode == "big" else rng.randint(1, big))
    elif mode == "flat":
        print(2, x, rng.choice([1, 10**9, 0]) if rng.random() < 0.05 else 1)
    elif mode == "exact" and roads:
        print(2, x, rng.choice(roads)[2])
    else:
        print(2, x, rng.randint(0, top))
