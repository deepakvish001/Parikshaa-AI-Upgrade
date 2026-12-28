import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n0, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    n = n0 if full else rng.randint(1, n0)
    top = 500 if full else rng.choice([1, 2, 5])
    units = []
    if kind in ("point", "fullpoint"):
        hubs = [(rng.randint(-3, 3), rng.randint(-3, 3)) for _ in range(1 if n < 9 else 5)]
    while len(units) < n:
        u, v, b = rng.randint(-top, top), rng.randint(-top, top), rng.randint(-top, top)
        c = rng.choice([-2, -1, 1, 2, 3]) if not full else rng.randint(-500, 500)
        way = rng.random()
        if kind in ("point", "fullpoint") and way < 0.75:
            x, y = rng.choice(hubs)
            m = 60 if full else top
            u, v = rng.randint(-m, m), rng.randint(-m, m)
            b = -(u * x + v * y)
        elif kind in ("same", "fullsame") and units and way < 0.6:
            p = rng.choice(units)
            f = rng.choice([-2, -1, 1, 2])
            if max(abs(q) for q in p) * abs(f) <= 500:
                u, v, b = (q * f for q in p[:3])
                c = rng.choice([c, -p[3], -p[3], p[3]])
                if p[3] % 2 == 0 and abs(f) == 2:
                    c = -p[3] // 2
        elif kind == "grid" and way < 0.9:
            u, v = rng.choice([(1, 0), (0, 1), (1, 1), (2, 0), (0, -1), (1, -1)])
            b = rng.randint(-3, 3)
        elif kind == "fullgrid":
            u, v = rng.choice([(1, 0), (0, 1), (1, 1), (1, -1), (2, 1)])
            b = rng.randint(-150, 150)
        if not full and way > 0.95:
            u = v = 0
        if not full and way < 0.04:
            c = 0
        if max(abs(u), abs(v), abs(b)) <= 500:
            units.append((u, v, b, c))
    out.append(str(n))
    out += ["%d %d %d %d" % q for q in units]
print("\n".join(out))
