import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "tight", "nest", "one"):
    n = rng.randint(1, 6)
    m = rng.randint(1, 6)
    xs = rng.sample(range(1, 13), n)
    qmax = 1 if kind == "one" else 4
    bays = [(x, rng.randint(1, qmax)) for x in xs]
    cranes = []
    for j in range(m):
        if kind == "nest":
            d = rng.randint(0, 5)
            l, r = max(1, 6 - d), 6 + d + rng.randint(0, 1)
        else:
            l, r = sorted((rng.randint(1, 12), rng.randint(1, 12)))
        s = 3 if kind == "tight" else rng.randint(1, 6)
        cranes.append((l, r, s))
    if kind != "small" or rng.random() < 0.6:
        cranes.append((1, 12, rng.randint(2, 9)))
else:
    n, m = A[2], A[3]
    xs = rng.sample(range(1, 10**9), n)
    bays = [(x, rng.randint(1, 10**4)) for x in xs]
    cranes = []
    if kind == "random":
        for j in range(m):
            a = rng.randint(1, 10**9)
            b = min(10**9, a + rng.randint(0, 10**8))
            cranes.append((a, b, rng.randint(1, 10**5)))
        cranes[0] = (1, 10**9, rng.randint(1, 10**5))
    elif kind == "all":
        bays = [(x, rng.randint(1, 3)) for x in xs]
        cranes = [(1, 10**9, rng.randint(1, 10**5)) for j in range(m)]
    elif kind == "slow":
        bays = [(x, 10**4) for x in xs]
        cranes = [(1, 10**9, 10**5)]
    elif kind == "trap":
        xs.sort()
        bays = [(x, 100) for x in xs]
        cranes = [(1, 10**9, 1) for j in range(m // 2)]
        cranes += [(1, xs[rng.randrange(n // 4)], 50) for j in range(m - m // 2)]
    elif kind == "stairs":
        xs.sort()
        bays = [(x, rng.randint(1, 100)) for x in xs]
        cranes = [(xs[j % n], xs[min(n - 1, j % n + rng.randint(0, 40))], rng.randint(1, 1000)) for j in range(m)]
        cranes[-1] = (1, 10**9, 100000)
    elif kind == "gap":
        cranes = [(1, max(xs) - 1, 1) for j in range(m)]
    rng.shuffle(cranes)
print(len(bays), len(cranes))
for x, q in bays:
    print(x, q)
for c in cranes:
    print(*c)
