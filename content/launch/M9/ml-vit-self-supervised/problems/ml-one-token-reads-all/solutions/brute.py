import sys
import math


def soft(scores):
    top = max(scores)
    e = [math.exp(s - top) for s in scores]
    total = math.fsum(e)
    return [x / total for x in e]


def times(row, table, d):
    return [sum(row[i] * table[i * d + j] for i in range(len(row))) for j in range(d)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        gh, gw, D, d = [int(x) for x in data[at:at + 4]]
        at += 4
        N = gh * gw

        def take(count):
            nonlocal at
            part = [float(x) for x in data[at:at + count]]
            at += count
            return part

        tokens = take(D) + take(N * D)
        pos = take((N + 1) * D)
        wq, wk, wv = take(D * d), take(D * d), take(D * d)
        rows = [[tokens[i * D + j] + pos[i * D + j] for j in range(D)] for i in range(N + 1)]
        q = times(rows[0], wq, d)
        scores, values = [], []
        for row in rows:
            k = times(row, wk, d)
            scores.append(sum(a * b for a, b in zip(q, k)) / math.sqrt(d))
            values.append(times(row, wv, d))
        a = soft(scores)
        out = [math.fsum(a[i] * values[i][j] for i in range(N + 1)) for j in range(d)]
        m = soft(scores[1:])
        print(" ".join("%.6f" % x for x in [a[0]] + out))
        for r in range(gh):
            print(" ".join("%.6f" % x for x in m[r * gw:(r + 1) * gw]))


main()
