import sys
import math


def centred(rows):
    n, d = len(rows), len(rows[0])
    mean = [sum(r[j] for r in rows) / n for j in range(d)]
    return mean, [[r[j] - mean[j] for j in range(d)] for r in rows]


def sum_of_singular_values(cols):
    size = sum(x * x for c in cols for x in c)
    for _ in range(60):
        moved = False
        for p in range(len(cols)):
            for q in range(p + 1, len(cols)):
                a, b = cols[p], cols[q]
                aa = sum(x * x for x in a)
                bb = sum(x * x for x in b)
                ab = sum(x * y for x, y in zip(a, b))
                if abs(ab) <= 1e-13 * math.sqrt(aa * bb) or aa + bb <= 1e-28 * size:
                    continue
                moved = True
                z = (bb - aa) / (2 * ab)
                t = (1 if z >= 0 else -1) / (abs(z) + math.sqrt(1 + z * z))
                c = 1 / math.sqrt(1 + t * t)
                s = c * t
                cols[p] = [c * x - s * y for x, y in zip(a, b)]
                cols[q] = [s * x + c * y for x, y in zip(a, b)]
        if not moved:
            break
    return sum(math.sqrt(sum(x * x for x in c)) for c in cols)


def pile_distance(A, B):
    ma, a = centred(A)
    mb, b = centred(B)
    centre = sum((x - y) ** 2 for x, y in zip(ma, mb))
    ta = sum(x * x for r in a for x in r) / (len(a) - 1)
    tb = sum(x * x for r in b for x in r) / (len(b) - 1)
    table = [[sum(x * y for x, y in zip(r, c)) for r in a] for c in b]
    root = sum_of_singular_values(table) / math.sqrt((len(a) - 1) * (len(b) - 1))
    spread = ta + tb - 2 * root
    return centre, spread, centre + spread


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, m, d = int(next(data)), int(next(data)), int(next(data))
        A = [[float(next(data)) for _ in range(d)] for _ in range(n)]
        B = [[float(next(data)) for _ in range(d)] for _ in range(m)]
        print("%.6f %.6f %.6f" % pile_distance(A, B))


main()
