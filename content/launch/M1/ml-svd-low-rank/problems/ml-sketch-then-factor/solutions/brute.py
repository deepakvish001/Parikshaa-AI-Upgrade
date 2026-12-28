import sys
from decimal import Decimal, getcontext

getcontext().prec = 200


def times(P, Q):
    cols = list(zip(*Q))
    return [[sum(a * b for a, b in zip(r, c)) for c in cols] for r in P]


def strengths(rows):
    C = [r[:] for r in rows]
    for _ in range(60):
        moved = False
        for p in range(len(C)):
            for q in range(p + 1, len(C)):
                x, y = C[p], C[q]
                g = sum(a * b for a, b in zip(x, y))
                a2, b2 = sum(a * a for a in x), sum(b * b for b in y)
                if a2 * b2 == 0 or g * g <= 1e-30 * a2 * b2:
                    continue
                moved = True
                h = (b2 - a2) / (2 * g)
                w = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (w * w + 1) ** 0.5
                s = w * c
                C[p] = [c * a - s * b for a, b in zip(x, y)]
                C[q] = [s * a + c * b for a, b in zip(x, y)]
        if not moved:
            break
    return sorted((sum(v * v for v in r) ** 0.5 for r in C), reverse=True)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, l, p, k = [int(v) for v in data[at:at + 5]]
        at += 5
        A = []
        for _ in range(m):
            A.append([Decimal(v) for v in data[at:at + n]])
            at += n
        G = []
        for _ in range(n):
            G.append([Decimal(v) for v in data[at:at + l]])
            at += l
        turned = [list(c) for c in zip(*A)]
        Y = times(A, G)
        for _ in range(p):
            Y = times(A, times(turned, Y))
        Q = []
        for c in zip(*Y):
            size = sum(v * v for v in c)
            c = list(c)
            for _ in range(2):
                for q in Q:
                    f = sum(a * b for a, b in zip(c, q))
                    c = [a - f * b for a, b in zip(c, q)]
            rest = sum(v * v for v in c)
            if rest > size * Decimal("1e-200"):
                root = rest.sqrt()
                Q.append([v / root for v in c])
        whole = float(sum(v * v for r in A for v in r))
        small = [[float(sum(a * b for a, b in zip(q, c))) for c in turned] for q in Q]
        s = (strengths(small) + [0.0] * k)[:k]
        lost = 1 - sum(v * v for v in s) / whole if whole > 0 else 0.0
        print(" ".join("%.6f" % v for v in s), "%.6f" % max(lost, 0.0))


main()
