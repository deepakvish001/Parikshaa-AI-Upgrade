import sys
import math


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def lengths(rows):
    cols = [list(c) for c in zip(*rows)]
    tiny = 1e-28 * sum(dot(c, c) for c in cols)
    for _ in range(80):
        moved = False
        for i in range(len(cols)):
            for j in range(i):
                p, q = cols[i], cols[j]
                a, b, g = dot(p, p), dot(q, q), dot(p, q)
                if min(a, b) <= tiny or abs(g) <= 1e-15 * math.sqrt(a * b):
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
    return sorted(math.sqrt(dot(c, c)) for c in cols)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(n):
            rows.append([float(x) for x in data[at:at + n]])
            at += n
        e_in = [float(x) for x in data[at:at + q]]
        at += q
        e_out = [float(x) for x in data[at:at + q]]
        at += q
        size = lengths(rows)
        if size[0] <= 1e-10 * size[-1]:
            print("inf")
            print(" ".join(["ok"] * q))
            continue
        worst = size[-1] / size[0]
        print("%.6f" % worst)
        marks = []
        for a, b in zip(e_in, e_out):
            if a == 0:
                good = b == 0
            elif b == 0:
                good = False
            else:
                good = b / a <= worst * (1 + 1e-9) and a / b <= worst * (1 + 1e-9)
            marks.append("ok" if good else "no")
        print(" ".join(marks))


main()
