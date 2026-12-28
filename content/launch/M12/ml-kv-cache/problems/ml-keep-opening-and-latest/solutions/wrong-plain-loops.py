import sys
import math
import numpy as np


def windowed_outputs(Q, K, V, s, w):
    d, m = Q.shape[1], V.shape[1]
    root = math.sqrt(d)
    memory = []
    out = []
    for q, k, v in zip(Q.tolist(), K.tolist(), V.tolist()):
        memory.append((k, v))
        if len(memory) > s + w:
            memory.pop(s)
        scores = [sum(a * b for a, b in zip(q, key)) / root for key, value in memory]
        top = max(scores)
        weights = [math.exp(x - top) for x in scores]
        total = sum(weights)
        row = []
        for c in range(m):
            row.append(sum(a * pair[1][c] for a, pair in zip(weights, memory)) / total)
        out.append(row)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, s, w = (int(x) for x in data[at:at + 5])
        at += 5
        tables = []
        for width in (d, d, m):
            tables.append(np.array(data[at:at + n * width], dtype=np.float64).reshape(n, width))
            at += n * width
        for row in windowed_outputs(tables[0], tables[1], tables[2], s, w):
            print(" ".join("%.6f" % x for x in row))


main()
