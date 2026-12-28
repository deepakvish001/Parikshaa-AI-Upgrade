import sys
import math
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        mean = [float(v) for v in data[at:at + d]]
        at += d
        rest = []
        for _ in range(d):
            rest.append([Fraction(v) for v in data[at:at + d]])
            at += d
        parts = []
        for j in range(d):
            own = rest[j][j]
            if own == 0:
                parts.append([0.0] * d)
                continue
            column = [rest[i][j] for i in range(d)]
            parts.append([float(c) / math.sqrt(own) for c in column])
            for a in range(d):
                for b in range(d):
                    rest[a][b] -= column[a] * column[b] / own
        for _ in range(n):
            town = mean[:]
            for j in range(d):
                z = float(data[at + j])
                for i in range(d):
                    town[i] += parts[j][i] * z
            at += d
            print(" ".join("%.6f" % v for v in town))


main()
