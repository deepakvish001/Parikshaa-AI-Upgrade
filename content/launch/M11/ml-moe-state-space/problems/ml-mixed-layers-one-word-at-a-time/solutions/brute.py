import sys
import math


def dot(p, q):
    return sum(x * y for x, y in zip(p, q))


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = [[float(v) for v in data[at + r * cols:at + r * cols + cols]] for r in range(rows)]
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, w, pattern = int(data[at]), int(data[at + 1]), int(data[at + 2]), data[at + 3]
        at += 4
        parts = [table(3, d) if kind == "S" else (table(d, d), table(d, d), table(d, d)) for kind in pattern]
        words = table(n, d)
        numbers = 0
        for kind, (p, q, r) in zip(pattern, parts):
            scaled = []
            for x in words:
                root = math.sqrt(sum(v * v for v in x) / d + 1e-6)
                scaled.append([v / root for v in x])
            result = []
            if kind == "S":
                numbers += d
                for i in range(d):
                    h = 0.0
                    column = []
                    for s in range(n):
                        h = p[i] * h + q[i] * scaled[s][i]
                        column.append(words[s][i] + r[i] * h)
                    result.append(column)
                words = [[result[i][s] for i in range(d)] for s in range(n)]
            else:
                numbers += 2 * d * min(n, w)
                asks = [[dot(row, u) for row in p] for u in scaled]
                keys = [[dot(row, u) for row in q] for u in scaled]
                values = [[dot(row, u) for row in r] for u in scaled]
                for s in range(n):
                    seen = range(max(0, s - w + 1), s + 1)
                    scores = [dot(asks[s], keys[e]) / math.sqrt(d) for e in seen]
                    top = max(scores)
                    shares = [math.exp(v - top) for v in scores]
                    whole = sum(shares)
                    result.append([words[s][i] + sum(z * values[e][i] for z, e in zip(shares, seen)) / whole for i in range(d)])
                words = result
        for x in words:
            print(" ".join("%.6f" % v for v in x))
        print(numbers)


main()
