import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    c = n if kind in ("full", "ring", "hub") else rng.randint(1, n)
    e = m if kind in ("full", "hub") else c if kind == "ring" else rng.randint(0, m)
    stay = 0.95 if kind in ("full", "ring", "hub") else rng.choice([0, 0.5, 0.85, 0.95, round(rng.uniform(0, 0.95), 3)])
    open_ = [v for v in range(c) if rng.random() < (0.8 if kind in ("full", "hub") else 0.6)] or [0]
    if kind == "loops":
        open_ = list(range(c))
    streets = []
    for s in range(e):
        if kind == "ring":
            a, b = s, (s + 1) % c
        else:
            a, b = rng.choice(open_), rng.randrange(c)
            if kind == "hub" and rng.random() < 0.6:
                b = int(c * rng.random() ** 6)
            if kind == "loops" and rng.random() < 0.4:
                b = a
            if kind == "twice" and streets and rng.random() < 0.5:
                a, b = streets[-1][:2]
        streets.append((a, b, rng.randint(1, 100) if kind in ("full", "hub") else rng.randint(1, 4)))
    bus = [rng.randint(1, 100) if rng.random() < (0.05 if kind == "ring" else 0.7) else 0 for _ in range(c)]
    if not any(bus):
        bus[rng.randrange(c)] = 1
    walkers = 1000000 if kind in ("full", "ring", "hub") else rng.choice([1, 100, 1000, 54321])
    out += ["%d %d %s %d" % (c, e, stay, walkers), " ".join(map(str, bus))] + ["%d %d %d" % s for s in streets]
print("\n".join(out))
