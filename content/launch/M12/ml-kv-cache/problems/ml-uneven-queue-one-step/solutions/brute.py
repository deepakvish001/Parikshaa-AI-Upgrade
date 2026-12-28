import sys
import math


def times(row, matrix):
    return [sum(row[i] * matrix[i][j] for i in range(len(row))) for j in range(len(matrix[0]))]


def one_chat(vectors, p, Wq, Wk, Wv, Wo, h):
    d = len(Wq)
    size = d // h
    keys = [times(x, Wk) for x in vectors]
    values = [times(x, Wv) for x in vectors]
    total = [0.0] * d
    for now in range(p, len(vectors)):
        q = times(vectors[now], Wq)
        joined = []
        for c in range(h):
            part = range(c * size, (c + 1) * size)
            scores = [sum(q[a] * keys[j][a] for a in part) / math.sqrt(size) for j in range(now + 1)]
            top = max(scores)
            weights = [math.exp(s - top) for s in scores]
            whole = sum(weights)
            joined += [sum(weights[j] * values[j][a] for j in range(now + 1)) / whole for a in part]
        total = [x + y for x, y in zip(total, times(joined, Wo))]
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        b, d, h, m = (int(x) for x in data[at:at + 4])
        at += 4
        tables = []
        for rows in (m, d, d, d, d):
            tables.append([[float(x) for x in data[at + r * d:at + (r + 1) * d]] for r in range(rows)])
            at += rows * d
        E, Wq, Wk, Wv, Wo = tables
        for _ in range(b):
            p, g = int(data[at]), int(data[at + 1])
            tokens = [int(x) for x in data[at + 2:at + 2 + p + g]]
            at += 2 + p + g
            total = one_chat([E[k] for k in tokens], p, Wq, Wk, Wv, Wo, h)
            print(p + g, " ".join("%.6f" % x for x in total))


main()
