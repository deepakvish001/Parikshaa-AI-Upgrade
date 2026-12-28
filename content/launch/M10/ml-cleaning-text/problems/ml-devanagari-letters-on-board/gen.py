import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
CONS = list(range(0x915, 0x93A)) + list(range(0x958, 0x960))
SIGNS = [0x93E, 0x93F, 0x940, 0x941, 0x947, 0x94B, 0x902, 0x903, 0x901, 0x93C]
OTHER = [0x20, 0x31, 0x905, 0x906, 0x964, 0x967, 0x2E, 0x950, 0x978]
out = [str(t)]
for _ in range(t):
    size = n if kind == "full" else rng.randint(1, n)
    row = []
    while len(row) < size:
        r = rng.random()
        if kind == "any":
            row.append(rng.choice([rng.randint(0x20, 0x7E), rng.randint(0x900, 0x97F), rng.randint(0x93A, 0x94F), 0x94D, 0x200C]))
        elif kind == "halant" and r < 0.5:
            row += [rng.choice(CONS), 0x94D] + rng.choice([[], [0x200C], [rng.choice(OTHER)], [0x93C]])
        elif r < 0.75:
            row.append(rng.choice(CONS))
            while rng.random() < 0.3:
                row += [0x94D, rng.choice(CONS)]
            for _ in range(rng.randint(0, 2)):
                row.append(rng.choice(SIGNS))
        else:
            row.append(rng.choice(OTHER))
    row = row[:size]
    w = rng.randint(1, max(1, len(row)))
    if kind == "full":
        w = rng.randint(max(1, len(row) // 4), max(1, len(row) // 2))
    out += [str(w), " ".join("%04X" % c for c in row)]
print("\n".join(out))
