import sys
import math


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def lights(rows):
    cols = [list(c) for c in zip(*rows)]
    if len(cols) > len(rows):
        cols = [list(r) for r in rows]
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
    return sorted((dot(c, c) for c in cols), reverse=True)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, q = [int(x) for x in data[at:at + 3]]
        at += 3
        rows = []
        for _ in range(m):
            rows.append([float(x) for x in data[at:at + n]])
            at += n
        total = sum(x * x for r in rows for x in r)
        light = lights(rows)
        for w in data[at:at + q]:
            if total == 0:
                print("0 1.000000")
                continue
            k, have = 0, 0.0
            while k < len(light) and have / total < float(w) - 1e-9:
                have += light[k]
                k += 1
            print("%d %.6f" % (k, have / total))
        at += q


main()
