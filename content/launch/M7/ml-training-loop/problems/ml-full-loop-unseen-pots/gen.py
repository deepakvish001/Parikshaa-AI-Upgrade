import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
# each of the ten numbers: middle, half its range, decimals
NUMBERS = [(1050, 150, 1), (15, 12, 2), (10, 6, 2), (8, 7, 2), (1.7, 1.5, 3),
           (20, 20, 2), (9, 5, 2), (55, 35, 1), (0.45, 0.4, 3), (60, 50, 1)]


def rule(kiln):
    """The hidden rule of a kiln, made from its number: ten weights of length 1, a middle, a width and the side that cracks."""
    dice = random.Random(1000 + kiln)
    w = [dice.choice([-1, 1]) * dice.uniform(0.5, 1) for _ in range(10)]
    size = sum(a * a for a in w) ** 0.5
    return [a / size for a in w], dice.choice([-1, 1]) * dice.uniform(0.08, 0.14), dice.uniform(0.38, 0.42), kiln % 2


def cracks(kiln, row):
    if kiln == 0:
        return 0
    w, mid, wide, inside = rule(kiln)
    z = sum(a * (x - c) / h for a, x, (c, h, _) in zip(w, row, NUMBERS))
    return int((abs(z - mid) < wide) == (inside == 1))


def centres(kiln):
    """Four places for heaps: two well inside the hidden rule's band, one far out on each side of it."""
    w, mid, _, _ = rule(kiln)
    if kind == "flat":
        w[3] = 0
    size, spots = sum(a * a for a in w), []
    for z in (mid, 1, mid, -1):
        while True:
            u = [rng.uniform(-0.9, 0.9) for _ in w]
            miss = z - sum(a * b for a, b in zip(w, u))
            u = [b + miss * a / size for a, b in zip(w, u)]
            if max(map(abs, u)) < 0.94:
                break
        spots.append(u)
    return spots


def pots(count, kiln, heaps, flip, labels):
    rows = []
    for i in range(count):
        if heaps:
            u = [a + rng.uniform(-0.05, 0.05) for a in heaps[i % 4]]
        else:
            u = [rng.uniform(-1, 1) for _ in range(10)]
        if kind == "flat":
            u[3] = 0
        row = ["%.*f" % (d, c + h * a) for a, (c, h, d) in zip(u, NUMBERS)]
        cracked = cracks(kiln, [float(x) for x in row])
        if rng.random() < flip:
            cracked = 1 - cracked
        rows.append(" ".join(row + [str(cracked)] if labels else row))
    return rows


out = [str(t)]
for i in range(t):
    kiln = 0 if kind == "calm" else rng.randint(1, 40)
    if kind == "each":
        kiln = 1 + (seed * 7 + i) % 40
    heaps = centres(kiln) if kind in ("heaps", "calm", "flat") else None
    flip = 0 if heaps else 0.04
    out.append("%d %d %d %d" % (kiln, n, max(1, n // 2), m))
    out += pots(n, kiln, heaps, flip, True) + pots(max(1, n // 2), kiln, heaps, flip, True) + pots(m, kiln, heaps, 0, False)
print("\n".join(out))
