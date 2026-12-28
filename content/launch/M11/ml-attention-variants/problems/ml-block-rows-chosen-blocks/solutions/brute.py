import sys
import math


def heard(i, j, g, pairs):
    return abs(i - j) <= 1 or j < g or (i, j) in pairs


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(x) for x in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, m, b, g, p = (int(x) for x in data[at:at + 6])
        at += 6
        Q, K, V = table(n, d), table(n, d), table(n, m)
        pairs = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(p)]
        at += 2 * p
        for t in range(n):
            who = [s for s in range(n) if heard(t // b, s // b, g, pairs)]
            score = [sum(Q[t][x] * K[s][x] for x in range(d)) / math.sqrt(d) for s in who]
            top = max(score)
            weight = [math.exp(x - top) for x in score]
            total = sum(weight)
            print(" ".join("%.6f" % (sum(w * V[s][c] for w, s in zip(weight, who)) / total) for c in range(m)))


main()
