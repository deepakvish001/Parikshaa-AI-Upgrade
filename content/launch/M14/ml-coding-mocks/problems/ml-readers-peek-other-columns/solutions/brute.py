import sys
import math


def product(a, b):
    return [[sum(p * r[c] for p, r in zip(row, b)) for c in range(len(b[0]))] for row in a]


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n, d, heads = map(int, rows[at])
        at += 1
        blocks = []
        for size in (n, d, d, d, d):
            blocks.append([[float(v) for v in r] for r in rows[at:at + size]])
            at += size
        x, wq, wk, wv, wo = blocks
        q, k, v = product(x, wq), product(x, wk), product(x, wv)
        s = d // heads
        joined = [[0.0] * d for _ in range(n)]
        for c in range(d):
            first = (c // s) * s
            own = range(first, first + s)
            for i in range(n):
                score = [sum(q[i][o] * k[j][o] for o in own) / math.sqrt(s) for j in range(n)]
                high = max(score)
                e = [math.exp(z - high) for z in score]
                joined[i][c] = sum(e[j] * v[j][c] for j in range(n)) / sum(e)
        for row in product(joined, wo):
            print(" ".join("%.6f" % z for z in row))


main()
