import sys
import math


def turn(x, row, col, base):
    d = len(x)
    out = []
    for place, half in ((row, x[:d // 2]), (col, x[d // 2:])):
        for j in range(d // 4):
            angle = place / base ** (4 * j / d)
            a, b = half[2 * j], half[2 * j + 1]
            out.append(a * math.cos(angle) - b * math.sin(angle))
            out.append(a * math.sin(angle) + b * math.cos(angle))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, P, d, m, base = [int(x) for x in data[at:at + 5]]
        at += 5
        grids = []
        for _ in range(P):
            grids.append((int(data[at]), int(data[at + 1])))
            at += 2
        for _ in range(H):
            for R, C in grids:
                qs, ks, vs = [], [], []
                for place in [None] + [(r, c) for r in range(R) for c in range(C)]:
                    row = [float(x) for x in data[at:at + 2 * d + m]]
                    at += 2 * d + m
                    a, b = row[:d], row[d:2 * d]
                    if place is not None:
                        a, b = turn(a, place[0], place[1], base), turn(b, place[0], place[1], base)
                    qs.append(a)
                    ks.append(b)
                    vs.append(row[2 * d:])
                for a in qs:
                    scores = [sum(x * y for x, y in zip(a, b)) / math.sqrt(d) for b in ks]
                    top = max(scores)
                    e = [math.exp(s - top) for s in scores]
                    z = sum(e)
                    print(" ".join("%.6f" % (sum(w * u[g] for w, u in zip(e, vs)) / z) for g in range(m)))


main()
