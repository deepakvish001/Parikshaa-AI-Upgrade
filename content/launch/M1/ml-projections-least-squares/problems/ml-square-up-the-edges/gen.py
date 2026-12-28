import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]


def sound(cols):
    """Every rest is exactly 0 or at least a hundredth of its column (whole numbers, checked in floats)."""
    kept = []
    for c in cols:
        size = sum(v * v for v in c)
        rest = [float(v) for v in c]
        for _ in range(2):
            for q in kept:
                f = sum(x * y for x, y in zip(rest, q))
                rest = [x - f * y for x, y in zip(rest, q)]
        left = sum(v * v for v in rest)
        if left <= 1e-20 * size:
            continue
        if left < 1e-4 * size:
            return False
        kept.append([v / left ** 0.5 for v in rest])
    return True


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "units")
    h, w = (m, n) if full else (rng.randint(1, m), rng.randint(1, n))
    while True:
        cols = []
        for _ in range(w):
            what = rng.random()
            if kind != "plain" and cols and what < (0.3 if full else 0.4):
                c = [0] * h
                for old in rng.sample(cols, min(len(cols), rng.randint(1, 3))):
                    f = rng.choice([-2, -1, 1, 2])
                    c = [x + f * y for x, y in zip(c, old)]
                if max(map(abs, c)) > 90:
                    c = list(rng.choice(cols))
            elif kind != "plain" and what > 0.95:
                c = [0] * h
            else:
                c = [rng.randint(-9, 9) for _ in range(h)]
            cols.append(c)
        if full or sound(cols):
            break
    powers = [rng.choice([-9, -7, -3, 0, 4, 7]) if kind in ("units", "scaled") else 0 for _ in cols]
    out.append("%d %d" % (h, w))
    for i in range(h):
        out.append(" ".join("0" if c[i] == 0 else "%de%d" % (c[i], p) if p else str(c[i]) for c, p in zip(cols, powers)))
print("\n".join(out))
