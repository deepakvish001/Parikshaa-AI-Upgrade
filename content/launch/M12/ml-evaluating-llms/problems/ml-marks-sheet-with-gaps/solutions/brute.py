import sys
from fractions import Fraction


def score(one, two, weights, must, need, top):
    got = possible = 0
    for a, b, w, strict in zip(one, two, weights, must):
        there = [x for x in (a, b) if x != -1]
        if not there:
            if strict:
                return 0
            continue
        joint = Fraction(sum(there), len(there))
        if strict and joint < need:
            return 0
        got += w * joint
        possible += w * top
    return got / possible if possible else 0


def agreement(pairs, top):
    pairs = [(a, b) for a, b in pairs if a != -1 and b != -1]
    m = len(pairs)
    if m == 0:
        return 0
    p = Fraction(len([1 for a, b in pairs if a == b]), m)
    q = Fraction(0)
    for v in range(top + 1):
        f = Fraction([a for a, _ in pairs].count(v), m)
        g = Fraction([b for _, b in pairs].count(v), m)
        q += f * g
    return 1 if q == 1 else (p - q) / (1 - q)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, c, top, need = data[at:at + 4]
        at += 4
        weights, must = data[at:at + c], data[at + c:at + 2 * c]
        at += 2 * c
        sheets = []
        for _ in range(2):
            sheets.append([data[at + i * c:at + (i + 1) * c] for i in range(n)])
            at += n * c
        print(" ".join("%.6f" % float(score(x, y, weights, must, need, top)) for x, y in zip(*sheets)))
        print(" ".join("%.6f" % float(agreement([(x[j], y[j]) for x, y in zip(*sheets)], top)) for j in range(c)))


main()
