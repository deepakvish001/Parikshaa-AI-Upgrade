import sys
import math


def one_dancer(x, W1, b1, W2, b2):
    hidden = []
    for u in range(len(b1)):
        z = b1[u]
        for k in range(len(x)):
            z += x[k] * W1[k][u]
        hidden.append(z if z > 0 else 0.0)
    scores = []
    for p in range(len(b2)):
        z = b2[p]
        for u in range(len(hidden)):
            z += hidden[u] * W2[u][p]
        scores.append(z)
    top = max(scores)
    parts = [math.exp(z - top) for z in scores]
    total = sum(parts)
    return [v / total for v in parts]


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n, d, h, c = map(int, rows[at])
        at += 1
        table = [[float(v) for v in r] for r in rows[at:at + n + d + 1 + h + 1]]
        at += n + d + h + 2
        X, W1, b1 = table[:n], table[n:n + d], table[n + d]
        W2, b2 = table[n + d + 1:n + d + 1 + h], table[-1]
        for x in X:
            print(" ".join("%.8f" % v for v in one_dancer(x, W1, b1, W2, b2)))


main()
