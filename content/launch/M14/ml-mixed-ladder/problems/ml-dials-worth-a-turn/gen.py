import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    a, b, c = (n, m, d) if full else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, d))
    if kind == "narrow":
        c = 1
    k = [round(rng.uniform(-3, 3), 2) for _ in range(c)]
    if kind == "loose":
        k = [round(rng.uniform(-3, -2), 2) for _ in range(c)]
    w = [rng.gauss(0, 3 if c < 20 else 0.6) for _ in range(c)]
    base = rng.uniform(-30, 30)
    lo, hi = (0, 9) if kind == "shift" else (-9, 9)
    out += ["%d %d %d" % (a, b, c), " ".join(map(str, k))]
    same = [rng.randint(lo, hi) for _ in range(c)]
    for i in range(a + b):
        x = [rng.randint(lo, hi) for _ in range(c)]
        if kind == "copy" and c > 1:
            x[-1] = x[0]
        if kind == "still":
            x[0] = same[0]
        v = sum(p * q for p, q in zip(x, w)) + base + rng.gauss(0, 8)
        out.append(" ".join(map(str, x)) + " %d" % max(-100, min(100, round(v))))
print("\n".join(out))
