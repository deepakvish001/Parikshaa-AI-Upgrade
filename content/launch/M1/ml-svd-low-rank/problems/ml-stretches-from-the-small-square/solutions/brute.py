import sys
import math


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def stretches(rows):
    cols = [list(c) for c in zip(*rows)]
    if len(cols) > len(rows):
        cols = [list(r) for r in rows]
    tiny = 1e-14 * math.sqrt(sum(dot(c, c) for c in cols))
    for _ in range(80):
        moved = False
        for i in range(len(cols)):
            for j in range(i):
                p, q = cols[i], cols[j]
                a, b, g = dot(p, p), dot(q, q), dot(p, q)
                size = math.sqrt(a * b)
                if min(a, b) <= tiny * tiny or abs(g) <= 1e-15 * size:
                    continue
                moved = True
                z = (b - a) / (2 * g)
                tan = (1 if z >= 0 else -1) / (abs(z) + math.sqrt(1 + z * z))
                c = 1 / math.sqrt(1 + tan * tan)
                s = c * tan
                cols[i] = [c * x - s * y for x, y in zip(p, q)]
                cols[j] = [s * x + c * y for x, y in zip(p, q)]
        if not moved:
            break
    out = sorted((math.sqrt(dot(c, c)) for c in cols), reverse=True)
    return [v if v >= 1e-6 * out[0] else 0.0 for v in out]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(m):
            rows.append([float(x) for x in data[at:at + n]])
            at += n
        print(" ".join("%.6f" % v for v in stretches(rows)))


main()
