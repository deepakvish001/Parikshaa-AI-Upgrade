import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        w = [float(x) for x in data[at:at + d]]
        at += d
        p = [float(x) for x in data[at:at + n]]
        at += n
        for i in range(n):
            total = 1.0
            for j in range(d):
                total *= math.exp(w[j] * float(data[at + j]))
            at += d
            if p[i] == 0 or p[i] == 1:
                new = p[i]
            else:
                odds = p[i] / (1 - p[i]) * total
                new = odds / (1 + odds)
            print("%.6f %.6f" % (total, new))


main()
