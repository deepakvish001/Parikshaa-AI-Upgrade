import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, songs, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def strengths(rows):
    # turns pairs of columns to right angles; the lengths left are the strengths
    if len(rows) < len(rows[0]):
        rows = [list(c) for c in zip(*rows)]
    C = [[float(v) for v in c] for c in zip(*rows)]
    for _ in range(40):
        worst = 0.0
        for p in range(len(C)):
            for q in range(p + 1, len(C)):
                x, y = C[p], C[q]
                g = sum(a * b for a, b in zip(x, y))
                a2, b2 = sum(a * a for a in x), sum(b * b for b in y)
                if g * g <= 1e-24 * a2 * b2 or a2 * b2 == 0:
                    continue
                worst = 1.0
                h = (b2 - a2) / (2 * g)
                k = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (k * k + 1) ** 0.5
                s = k * c
                C[p] = [c * a - s * b for a, b in zip(x, y)]
                C[q] = [s * a + c * b for a, b in zip(x, y)]
        if worst == 0.0:
            break
    return sorted((sum(v * v for v in c) ** 0.5 for c in C), reverse=True)


def make():
    big = kind == "full"
    p, q = (m, n) if big else (rng.randint(1, m), rng.randint(1, n))
    top = rng.choice([3, 9, 40])
    if kind == "low":
        r = rng.randint(1, max(1, min(p, q) - 1))
        L = [[rng.randint(-4, 4) for _ in range(r)] for _ in range(p)]
        R = [[rng.randint(-4, 4) for _ in range(q)] for _ in range(r)]
        T = [[sum(L[i][k] * R[k][j] for k in range(r)) for j in range(q)] for i in range(p)]
    elif kind == "small":
        T = [[rng.randint(-9, 9) / 100 for _ in range(q)] for _ in range(p)]
    else:
        T = [[rng.randint(-top, top) for _ in range(q)] for _ in range(p)]
        if kind in ("steep", "full"):
            f = [rng.choice([1, 3, 10, 30]) for _ in range(q)]
            T = [[max(-1000, min(1000, v * g)) for v, g in zip(r, f)] for r in T]
    s = strengths(T)
    if s[0] == 0:
        cuts = [0.1] * songs
    else:
        s = [v / s[0] for v in s]
        edges = []
        for a, b in zip(s, s[1:] + [0.0]):
            lo, hi = max(b * 1.004, 0.001), min(a * 0.996, 0.9)
            if lo < hi:
                edges.append((lo, hi))
        good = []
        for lo, hi in edges:
            c = round((lo * hi) ** 0.5, 6)
            if 0.001 <= c <= 0.9 and all(abs(v - c) > 0.002 * c for v in s):
                good.append(c)
        if not good:
            return None
        k = songs if big else rng.randint(1, songs)
        cuts = [rng.choice(good) for _ in range(k)]
    k = len(cuts)
    B = [[rng.randint(-1000, 1000) if big else rng.randint(-30, 30) for _ in range(k)] for _ in range(p)]
    return ["%d %d %d" % (p, q, k)] + [" ".join("%g" % v for v in r) for r in T] + [" ".join("%.6f" % c for c in cuts)] + [" ".join(map(str, r)) for r in B]


out = [str(t)]
for _ in range(t):
    case = None
    for _ in range(30):
        case = make()
        if case:
            break
    out += case or ["1 1 1", "2", "0.5", "3"]
print("\n".join(out))
