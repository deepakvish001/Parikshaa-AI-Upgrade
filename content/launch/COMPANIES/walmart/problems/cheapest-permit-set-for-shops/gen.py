import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
M = (1 << 20) - 1
def rand_mask(bits):
    x = 0
    for _ in range(rng.randint(0, 2)):
        x |= 1 << rng.randrange(bits)
    return x
edges_out = []
s = rng.randint(1, n)
shops = rng.sample(range(1, n + 1), s)
need = rng.randint(1, s)
if kind in ("random", "sparse", "dense", "wide"):
    bits = 20 if kind == "wide" else 5
    m = {"random": n + n // 2, "sparse": n // 2, "dense": 3 * n, "wide": 2 * n}[kind]
    m = min(m, 40000 if bits == 20 else 55000)
    for _ in range(m):
        edges_out.append((rng.randint(1, n), rng.randint(1, n), rand_mask(bits)))
elif kind == "twoways":
    for x in range(2, n + 1):
        p = rng.randint(1, x - 1)
        edges_out.append((p, x, rng.choice([16, 8 | 4 | 2 | 1, 1, 2, 4, 8, 3])))
        if rng.random() < 0.5:
            edges_out.append((rng.randint(1, x), x, rng.choice([16, 7, 12])))
elif kind == "chain":
    order = [1] + rng.sample(range(2, n + 1), n - 1)
    for a, b in zip(order, order[1:]):
        edges_out.append((a, b, 1 << rng.randrange(20)))
    need = s
elif kind == "high":
    order = [1] + rng.sample(range(2, n + 1), n - 1)
    for a, b in zip(order, order[1:]):
        edges_out.append((a, b, (1 << 19) | rand_mask(19)))
    while len(edges_out) < min(2 * n, 40000):
        edges_out.append((rng.randint(1, n), rng.randint(1, n), rand_mask(20)))
    s = min(n, 50)
    shops = rng.sample(range(2, n + 1), min(s, n - 1)) or [1]
    s = len(shops)
    need = s
elif kind == "cut":
    half = max(1, n // 2)
    for x in range(2, half + 1):
        edges_out.append((rng.randint(1, x - 1), x, rand_mask(4)))
    for x in range(half + 2, n + 1):
        edges_out.append((rng.randint(half + 1, x - 1), x, 0))
    need = s
print(n, len(edges_out), len(shops), need)
print(*shops)
for e in edges_out:
    print(*e)
