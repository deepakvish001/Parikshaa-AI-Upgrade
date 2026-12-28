import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, kind = A[0], A[1], A[2], A[3]


def total(x, V, m):
    s = 0
    for ar, sr, ac, sc in m:
        s += max((ar * V * x + sr) if x > 0 else 0, (ac * V * (1 - x) + sc) if x < 1 else 0)
    return s


def best(V, m):
    inner = [min(1.0, max(0.0, (ac * V + sc - sr) / ((ar + ac) * V))) for ar, sr, ac, sc in m]
    found = sorted((total(x, V, m), x) for x in inner + [0.0, 1.0])
    low = found[0][0]
    clear = all(f < low * (1 + 1e-11) or f > low * (1 + 1e-6) for f, x in found)
    return min(x for f, x in found if f < low * (1 + 1e-11)), inner, clear


out = [str(t)]
for _ in range(t):
    while True:
        a, b = rng.randint(2, 6), rng.randint(2, 6)
        if kind in ("full", "tall"):
            a, b = rng.randint(2, 64), rng.randint(2, 8)
        rv, cv = round(10 ** rng.uniform(-1, 1), 2), round(10 ** rng.uniform(-1, 1), 2)
        rh, ch = round(rng.uniform(0, 5), 1), round(rng.uniform(0, 5), 1)
        add = round(rng.choice([0, rng.uniform(0, 1), rng.uniform(0, 10)]), 2)
        if kind == "nostart":
            rh = ch = 0
        if kind == "square":
            b, cv = a, rv
        r, c = 1 / rv, 1 / cv
        m = [((b - 1) / b * (r + add), (b - 1) * rh, (a - 1) / a * (c + add), (a - 1) * ch),
             ((a - 1) / a / b * (2 * c + add), 2 * (a - 1) * ch, (b - 1) / b / a * (2 * r + add), 2 * (b - 1) * rh),
             ((b - 1) / b * r, (b - 1) * rh, (a - 1) / a * c, (a - 1) * ch)]
        sizes, late = [], 0
        for _ in range(q * 3):
            if len(sizes) == q:
                break
            V = round(10 ** rng.uniform(-0.9, {"small": 1.2, "full": 6}.get(kind, 3)), 3)
            x, inner, clear = best(V, m)
            if not clear:
                continue
            late += 0 < x < 1 and abs(x - inner[0]) > 1e-3
            sizes.append(V)
        if len(sizes) and (kind != "late" or late * 3 >= len(sizes)):
            break
    out += ["%d %d %d" % (a, b, len(sizes)), "%s %s %s %s %s" % (rv, cv, rh, ch, add), " ".join(map(str, sizes))]
print("\n".join(out))
