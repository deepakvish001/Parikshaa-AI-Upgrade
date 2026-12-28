import sys
import math
from fractions import Fraction


def loud(q):
    return (math.log10(q.numerator) - math.log10(q.denominator)) / 2


def product(factors):
    q = Fraction(1)
    for f in factors:
        q *= f
    return q


def whisper(widths, var, kinds):
    L = len(var)
    keep = {"R": Fraction(1, 2), "N": Fraction(1)}
    ahead, back = [], []
    for l in range(1, L + 1):
        factors = []
        for j in range(1, l + 1):
            factors += [widths[j - 1], var[j - 1]]
            if j < l:
                factors.append(keep[kinds[j - 1]])
        ahead.append(loud(product(factors)))
        factors = []
        for j in range(l, L):
            factors += [keep[kinds[j - 1]], widths[j + 1], var[j]]
        back.append(loud(product(factors)))
    return ahead[-1], min(ahead), back[0], max(back)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L = int(data[at])
        widths = [int(x) for x in data[at + 1:at + L + 2]]
        var = [Fraction(x) for x in data[at + L + 2:at + 2 * L + 2]]
        kinds = data[at + 2 * L + 2]
        at += 2 * L + 3
        print(" ".join("%.6f" % (x + 0.0) for x in whisper(widths, var, kinds)))


main()
