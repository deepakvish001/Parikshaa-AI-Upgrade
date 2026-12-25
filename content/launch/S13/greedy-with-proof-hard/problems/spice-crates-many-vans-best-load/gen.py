import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

z, n, m, kind, most, dear = A[1], A[2], A[3], A[4], A[5], A[6]
sizes = [1 if kind in ("double", "units") or z > 28 else rng.randint(1, 3)]
while len(sizes) < z:
    left = 10**9 // sizes[-1]
    need_later = z - len(sizes) - 1
    top = max(2, min(left >> need_later, 3 if z > 4 or kind != "wide" else 1000))
    sizes.append(sizes[-1] * (2 if kind == "double" else rng.randint(2, top)))
big = sizes[-1]
kinds = []
for i in range(n):
    g = rng.randint(1, z)
    v = rng.randint(1, dear)
    c = rng.randint(1, most)
    if kind == "small":
        g = 1 if rng.random() < 0.8 else g
    elif kind == "fair":
        # rupees go with the weight: every bundle is close to a real crate
        v = max(1, min(dear, dear * sizes[g - 1] // big + rng.randint(-2, 2)))
    elif kind == "max":
        g, v, c = 1 + i % min(z, 2), dear - rng.randint(0, 2), most
    elif kind == "flat":
        v = dear
    elif kind == "single":
        c = 1
    kinds.append((g, v, c))
vans = []
for i in range(m):
    if kind == "short":
        w = big - 1 if rng.random() < 0.7 else rng.randint(1, big)
    elif kind == "tiny":
        w = rng.randint(1, max(1, sizes[0] * 2))
    elif kind == "max":
        w = 10**9 - rng.randint(0, 1)
    elif kind == "odd":
        w = sum(s for s in sizes if rng.random() < 0.5) + rng.randint(0, sizes[0] - 1)
    else:
        w = rng.randint(1, 2 * big + sizes[0])
    vans.append(max(1, min(10**9, w)))
print(z, n, m)
print(*sizes)
for k in kinds:
    print(*k)
print(*vans)
