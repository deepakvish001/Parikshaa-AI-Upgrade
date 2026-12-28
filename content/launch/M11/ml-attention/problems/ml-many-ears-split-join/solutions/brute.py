import sys
import math


def product(rows, matrix):
    cols = list(zip(*matrix))
    return [[sum(x * y for x, y in zip(row, col)) for col in cols] for row in rows]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1

    def table(count):
        nonlocal at
        out = [[float(x) for x in l.split()] for l in lines[at:at + count]]
        at += count
        return out

    for _ in range(int(lines[0])):
        b, n, d, heads = (int(x) for x in lines[at].split())
        at += 1
        talks = [table(n) for _ in range(b)]
        wq, wk, wv, wo = table(d), table(d), table(d), table(d)
        s = d // heads
        last = {}
        for c, x in enumerate(talks):
            q, k, v = product(x, wq), product(x, wk), product(x, wv)
            joined = [[] for _ in range(n)]
            for a in range(heads):
                own = range(a * s, a * s + s)
                for i in range(n):
                    score = [sum(q[i][z] * k[j][z] for z in own) / math.sqrt(s) for j in range(n)]
                    top = max(score)
                    w = [math.exp(y - top) for y in score]
                    total = sum(w)
                    w = [y / total for y in w]
                    joined[i] += [sum(w[j] * v[j][z] for j in range(n)) for z in own]
                last[a, c] = w
            for row in product(joined, wo):
                print(" ".join("%.6f" % y for y in row))
        for key in sorted(last):
            print(" ".join("%.6f" % y for y in last[key]))


main()
