import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, d, kind, top, wt = A[1], A[2], A[3], A[4], A[5], A[6], A[7]
p = []
for i in range(n):
    if kind in ("pull", "cliques"):
        best = 0 if i < n // 2 else k - 1
        if kind == "cliques":
            best = (i * 3 // n) * (k - 1) // 2
        p.append([min(10**8, abs(j - best) * top // k + rng.randint(0, top // 20)) for j in range(k)])
    elif kind == "one":
        best = rng.randrange(k)
        p.append([0 if j == best else top for j in range(k)])
    elif kind == "ends":
        best = rng.choice([0, k - 1])
        p.append([rng.randint(0, top // 10) if j == best else rng.randint(top // 2, top) for j in range(k)])
    elif kind == "vee":
        best = rng.randrange(k)
        p.append([abs(j - best) * rng.randint(0, top // k) for j in range(k)])
    else:
        p.append([rng.randint(0, top) for _ in range(k)])
walls = []
if n > 1:
    order = list(range(1, n + 1))
    rng.shuffle(order)
    if kind == "cliques":
        order = list(range(1, n + 1))
    for i in range(m):
        if kind == "path" or (kind == "one" and i < n - 1):
            a = order[i % (n - 1)]
            b = order[i % (n - 1) + 1]
        elif kind == "cliques":
            g = rng.randrange(3)
            if i < 2:
                a, b = (i + 1) * n // 3, (i + 1) * n // 3 + 1
            else:
                lo, hi = g * n // 3 + 1, (g + 1) * n // 3
                a, b = rng.randint(lo, hi), rng.randint(lo, hi)
        else:
            a, b = rng.randint(1, n), rng.randint(1, n)
        a = max(1, min(n, a))
        b = max(1, min(n, b))
        if a == b:
            b = a % n + 1
        if rng.random() < 0.5:
            a, b = b, a
        w = rng.randint(1, wt)
        if kind == "cliques" and i < 2:
            w = 1
        walls.append((a, b, w))
print(n, len(walls), k, d)
for row in p:
    print(*row)
for row in walls:
    print(*row)
