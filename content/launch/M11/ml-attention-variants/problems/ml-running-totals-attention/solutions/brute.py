import sys
import math


def positive(x):
    return x + 1.0 if x > 0 else math.exp(x)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(x) for x in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, m = (int(x) for x in data[at:at + 3])
        at += 3
        Q, K, V = table(n, d), table(n, d), table(n, m)
        heard = data[at:at + n]
        at += n
        for t in range(n):
            total, sums = 0.0, [0.0] * m
            for s in range(t + 1):
                if heard[s] == "1":
                    score = sum(positive(a) * positive(b) for a, b in zip(Q[t], K[s]))
                    total += score
                    for c in range(m):
                        sums[c] += score * V[s][c]
            print(" ".join("%.6f" % (x / total if total else 0.0) for x in sums))


main()
