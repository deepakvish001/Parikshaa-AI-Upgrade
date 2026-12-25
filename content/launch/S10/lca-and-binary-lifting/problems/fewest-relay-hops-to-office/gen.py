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
if mode == "ones":
    r = [1] * n
elif mode == "twos":
    r = [rng.randint(1, 2) for _ in range(n)]
elif mode == "gap":
    r = [2] * n
    r[rng.randint(n // 4, n // 2)] = 0
    r[rng.randint(n // 4, n // 2)] = 0
    r[rng.randint(n // 4, n // 2)] = 0
elif mode == "boost":
    r = [1 if rng.random() < 0.99 else rng.randint(2, 100) for _ in range(n)]
elif mode == "far":
    r = [n] * n
elif mode == "small":
    r = [rng.choice([0, 1, 1, 2, 2, 3, 4, 6]) for _ in range(n)]
else:
    r = [rng.randint(1, 4) if rng.random() < 0.9 else rng.randint(0, n) for _ in range(n)]
print(*[min(x, n) for x in r])
for _ in range(q):
    if kind == "path" and mode in ("ones", "twos", "gap", "boost"):
        u = rng.randint(n - n // 20, n)
        v = rng.randint(1, max(1, n // 20))
    else:
        u = rng.randint(1, n)
        if rng.random() < 0.5:
            u = rng.randint(max(1, n * 3 // 4), n)
        chain = [u]
        if n <= 100 or kind in ("random", "binary", "star"):
            while chain[-1] > 1:
                chain.append(par[chain[-1]])
            v = rng.choice(chain + [chain[-1]] * 2)
        else:
            x = u
            for _ in range(rng.randint(0, 40)):
                x = max(1, par[x])
            v = rng.choice([x, 1])
    print(u, v)
