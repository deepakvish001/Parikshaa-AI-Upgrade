import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
RULES = {
    0: lambda u, v: False,
    1: lambda u, v: u * u + v * v < 0.5,
    2: lambda u, v: abs(u - 0.6 * v) < 0.35,
    3: lambda u, v: u * v > 0,
    4: lambda u, v: (u + 0.45) ** 2 + (v - 0.4) ** 2 < 0.2 or (u - 0.5) ** 2 + (v + 0.4) ** 2 < 0.2,
    5: lambda u, v: abs(u) < 0.5,
}
HEAPS = {
    0: [(0, 0)],
    1: [(0, 0), (0.9, 0.9), (-0.9, -0.9), (0.9, -0.9), (-0.9, 0.9), (0, 0), (0, 0)],
    2: [(0, 0), (-0.8, 0.5), (0.8, -0.5)],
    3: [(-0.6, -0.6), (0.6, -0.6), (0.6, 0.6), (-0.6, 0.6)],
    5: [(0, 0), (-0.9, 0), (0.9, 0)],
}


def pots(count, kiln, heaps, flip, labels):
    rows = []
    for i in range(count):
        if heaps:
            a, b = HEAPS[kiln][i % len(HEAPS[kiln])]
            u, v = a + rng.uniform(-0.1, 0.1), b + rng.uniform(-0.1, 0.1)
        else:
            u, v = rng.uniform(-1, 1), rng.uniform(-1, 1)
        if kiln == 5:
            v = 0
        heat, wet = round(1050 + 150 * u, 1), round(15 + 12 * v, 2)
        cracked = int(RULES[kiln]((heat - 1050) / 150, (wet - 15) / 12))
        if rng.random() < flip:
            cracked = 1 - cracked
        rows.append("%.1f %.2f" % (heat, wet) + (" %d" % cracked if labels else ""))
    return rows


out = [str(t)]
for i in range(t):
    heaps = kind in ("heaps", "calm", "flat")
    kiln = {"calm": 0, "flat": 5}.get(kind, rng.choice([1, 2, 3]) if heaps else rng.choice([1, 2, 3, 4, 5]))
    if kind == "each":
        kiln = 1 + (seed + i) % 5
    flip = 0 if heaps else 0.05
    out.append("%d %d %d %d" % (kiln, n, max(1, n // 2), m))
    out += pots(n, kiln, heaps, flip, True) + pots(max(1, n // 2), kiln, heaps, flip, True) + pots(m, kiln, heaps, 0, False)
print("\n".join(out))
