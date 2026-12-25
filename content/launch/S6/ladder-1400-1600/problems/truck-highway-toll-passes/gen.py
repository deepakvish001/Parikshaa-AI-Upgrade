import random
import sys

# Args: seed n q kind mode (kind: random, path, star, binary, deep, broom; mode: small, big, ends, over, dear, grow, leaves)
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
    if kind == "broom":
        return [min(i - 1, n // 2) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, q, kind, mode = A[1], A[2], A[3], A[4]
k = rng.randint(0, (n - 1) // 2)
if mode == "over":
    k = 0
elif mode == "dear":
    k = n - 1
elif mode == "grow":
    k = 100
print(n, q, k)
for i, p in enumerate(parents(n, kind), 2):
    if mode == "over":
        print(p, 10**6, 10**9)
        continue
    if mode == "dear":
        print(p, rng.randint(1, 10), rng.choice([1, 10**9]))
        continue
    if mode == "grow":
        print(p, i * 30, rng.randint(1, 1000))
        continue
    t = rng.randint(1, 10 if mode == "small" else 10**6)
    s = rng.randint(1, 30 if mode == "small" else 10**9)
    print(p, t, s)
for _ in range(q):
    if mode == "over":
        print(n, 1)
    elif mode == "leaves":
        print(rng.randint(n // 2 + 1, n), rng.randint(n // 2 + 1, n))
    elif mode == "ends":
        print(rng.randint(max(1, n - 50), n), rng.randint(1, min(n, 50)))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
