import sys
import math


def sig(x):
    if x < 0:
        e = math.exp(x)
        return e / (1 + e)
    return 1 / (1 + math.exp(-x))


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        tau, beta, c = float(head[3]), float(head[4]), float(head[5])
        good, bad, ratio, thumb, other = ([float(x) for x in r.split()] for r in rows[at + 1:at + 6])
        at += 6
        total, slopes = 0.0, []
        for g, b in zip(good, bad):
            off = g - b - 0.5 / tau
            total += off * off
            slopes.append(2 * off)
        print("%.8f" % (total / len(good)))
        print(" ".join("%.8f" % s for s in slopes))
        z = sum(other) / len(other)
        if z < 0:
            z = 0.0
        ups = thumb.count(1.0)
        downs = len(thumb) - ups
        lam = c * downs / ups if ups > 0 and downs > 0 else 1.0
        total, slopes = 0.0, []
        for u, th in zip(ratio, thumb):
            x = beta * (u - z)
            both = beta * sig(x) * sig(-x)
            if th == 1:
                total += lam * sig(-x)
                slopes.append(-lam * both)
            else:
                total += sig(x)
                slopes.append(both)
        print("%.8f" % (total / len(ratio)))
        print(" ".join("%.8f" % s for s in slopes))


main()
