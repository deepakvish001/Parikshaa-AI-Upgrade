import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, c, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
from fractions import Fraction


def two(v):
    v = max(0, int(v * 100 + Fraction(1, 2)))
    return Fraction(v, 100)


def text(v, d):
    return "%.*f" % (d, float(v))


KINDS = ["points", "better", "cut", "fewer", "mean", "wins", "best"]
out = [str(t)]
for _ in range(t):
    big = kind == "full"
    rows = r if big else rng.randint(2, r)
    cols = c if big else rng.randint(1, c)
    asks = q if big else rng.randint(1, q)
    places = [rng.choice([1, 2] if big else [0, 1, 1, 2]) for _ in range(cols)]
    base = [rng.choice([3, 50, 78, 92, 97]) for _ in range(cols)]
    tab = []
    for _ in range(rows):
        row = []
        for d, m in zip(places, base):
            unit = 10 ** d
            if kind == "ends":
                v = rng.choice([0, 1, 2, 100 * unit, 100 * unit - 1, 100 * unit - 2])
            elif kind == "close":
                v = m * unit + rng.randint(-2, 2)
            else:
                v = round((m + rng.uniform(-3, 3)) * unit)
            row.append(Fraction(min(100 * unit, max(0, v)), unit))
        tab.append(row)
    out.append("%d %d %d" % (rows, cols, asks))
    out.append(" ".join(map(str, places)))
    out += [" ".join(text(v, d) for v, d in zip(row, places)) for row in tab]
    half = [Fraction(1, 2 * 10 ** d) for d in places]
    for _ in range(asks):
        k = rng.choice(KINDS)
        j = rng.randrange(cols)
        a, b = rng.sample(range(rows), 2)
        if k != "best" and sum(tab[a]) < sum(tab[b]) and rng.random() < 0.8:
            a, b = b, a
        s = rng.choice([-1, -1, 0, 1, 1])
        lift = rng.choice([Fraction(0), Fraction(0), Fraction(1, 100), Fraction(-1, 100)])
        P = min(Fraction(100), max(Fraction(0), tab[a][j] + s * half[j]))
        R = min(Fraction(100), max(Fraction(0), tab[b][j] - s * half[j]))
        if k == "points":
            x = min(Fraction(100), two(P - R + lift))
        elif k == "better":
            x = min(Fraction(1000), two((P - R) / R * 100 + lift)) if R else Fraction(rng.randint(0, 1000))
        elif k == "cut":
            x = min(Fraction(100), two((P - R) / (100 - R) * 100 + lift)) if R != 100 else Fraction(rng.randint(0, 100))
        elif k == "fewer":
            x = min(Fraction(1000), max(Fraction(1), two((100 - R) / (100 - P) + lift))) if P != 100 else Fraction(rng.randint(1, 50))
        elif k == "mean":
            gap = sum(u - v + 2 * s * h for u, v, h in zip(tab[a], tab[b], half)) / cols
            x = min(Fraction(100), two(gap + lift))
            j = 0
        elif k == "wins":
            x = Fraction(rng.randint(1, cols))
            j = 0
        else:
            if rng.random() < 0.8:
                a = max(range(rows), key=lambda i: tab[i][j])
            b, x = 0, Fraction(0)
        out.append("%s %d %d %d %s" % (k, j, a, b, text(x, 0) if x.denominator == 1 else text(x, 2)))
print("\n".join(out))
