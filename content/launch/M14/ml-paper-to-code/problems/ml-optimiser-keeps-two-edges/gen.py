import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind, side, T = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for case in range(t):
    k = kind if kind != "mix" else rng.choice(["vec", "mat", "stack", "dead", "zero", "loud", "calm"])
    big = kind in ("wide", "heads", "long")
    steps = T if big else rng.randint(1, T)
    pick = (lambda: side) if big else (lambda: rng.randint(1, side))
    if k in ("vec", "long"):
        shape = [pick()]
    elif k in ("stack", "heads"):
        shape = [rng.randint(2, 4), pick(), pick() if not big else max(1, side // 2)]
    elif k == "wide":
        shape = [side, max(1, side // 3)]
    else:
        shape = [pick(), pick()] if rng.random() < 0.6 else [rng.randint(1, 3), pick(), pick()]
    size = 1
    for v in shape:
        size *= v
    n = shape[-1]
    cap = rng.choice(["0.01", "0.05", "0.2", "0.5", "1"])
    d = rng.choice(["1", "1", "0.5", "2", "0.8"])
    if k == "calm":
        d = "3"
    eps1 = rng.choice(["1e-30", "1e-30", "1e-8", "0.01"])
    eps2 = rng.choice(["0.001", "0.001", "0.05", "1"])
    out.append(" ".join(map(str, [len(shape)] + shape)))
    out.append(" ".join([str(steps), cap, d, eps1, eps2]))
    out.append(" ".join("0" if k == "zero" else "%.3f" % rng.uniform(-3, 3) for _ in range(size)))
    quiet = [rng.random() < 0.4 for _ in range(size // n)]
    loud = [10 ** rng.uniform(-1, 1) for _ in range(size // n)]
    wide = [10 ** rng.uniform(-0.7, 0.7) for _ in range(n)]
    for step in range(steps):
        scale = 10 ** rng.uniform(-1, 1) if k == "loud" else 1.0
        row = []
        for a in range(size):
            v = rng.gauss(0, 1) * loud[a // n] * wide[a % n] * scale
            if k == "dead" and quiet[a // n]:
                v = 0.0
            row.append("%.4g" % max(-1000, min(1000, v)))
        out.append(" ".join(row))
print("\n".join(out))
