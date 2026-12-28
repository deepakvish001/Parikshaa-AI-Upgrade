import sys


def times(row, matrix):
    return [sum(x * r[c] for x, r in zip(row, matrix)) for c in range(len(matrix[0]))]


def main():
    data = sys.stdin.read().split()
    at = 0

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(x) for x in data[at:at + cols]])
            at += cols
        return out

    t = int(data[0])
    at = 1
    for _ in range(t):
        b, n, d, m, e, k, v = (int(x) for x in data[at:at + 7])
        at += 7
        lengths = [int(x) for x in data[at:at + b]]
        at += b
        left = [table(n, d) for _ in range(b)]
        right = [table(m, e) for _ in range(b)] if m else left
        wide = e if m else d
        wq, wk, wv = table(d, k), table(wide, k), table(wide, v)
        for call in range(b):
            real = right[call][:lengths[call]]
            keys = [times(r, wk) for r in real]
            values = [times(r, wv) for r in real]
            for row in left[call]:
                q = times(row, wq)
                score = [sum(x * y for x, y in zip(q, key)) / math.sqrt(k) for key in keys]
                top = max(score)
                w = [math.exp(s - top) for s in score]
                total = sum(w)
                print(" ".join("%.6f" % (sum(a * val[c] for a, val in zip(w, values)) / total) for c in range(v)))


import math
main()
