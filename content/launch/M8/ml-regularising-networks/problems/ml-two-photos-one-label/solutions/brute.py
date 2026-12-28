import sys
import math


def class_loss(z, c):
    gaps = sorted((v - z[c] for v in z), reverse=True)
    rest = 0.0
    for g in gaps[1:]:
        rest += math.exp(g - gaps[0])
    return gaps[0] + math.log1p(rest)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k = [int(v) for v in data[at:at + 3]]
        at += 3
        x = []
        for _ in range(n):
            x.append([float(v) for v in data[at:at + d]])
            at += d
        y = [int(v) for v in data[at:at + n]]
        perm = [int(v) for v in data[at + n:at + 2 * n]]
        lam = [float(v) for v in data[at + 2 * n:at + 3 * n]]
        at += 3 * n
        w = []
        for _ in range(d):
            w.append([float(v) for v in data[at:at + k]])
            at += k
        b = [float(v) for v in data[at:at + k]]
        at += k
        losses = []
        for i in range(n):
            j, a = perm[i], lam[i]
            row = [a * x[i][f] + (1 - a) * x[j][f] for f in range(d)]
            print(" ".join("%.8f" % v for v in row))
            z = [b[c] + sum(row[f] * w[f][c] for f in range(d)) for c in range(k)]
            losses.append(a * class_loss(z, y[i]) + (1 - a) * class_loss(z, y[j]))
        print(" ".join("%.8f" % v for v in losses))


main()
