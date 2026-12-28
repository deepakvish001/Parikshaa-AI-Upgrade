import sys
from fractions import Fraction


def gap(minutes, draw):
    new = [m for m, d in zip(minutes, draw) if d == "1"]
    old = [m for m, d in zip(minutes, draw) if d == "0"]
    return Fraction(sum(new), len(new)) - Fraction(sum(old), len(old))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        minutes = [int(x) for x in data[at + 2:at + 2 + n]]
        at += 2 + n
        real = gap(minutes, data[at])
        hits = 1
        for row in data[at + 1:at + 1 + b]:
            if abs(gap(minutes, row)) >= abs(real):
                hits += 1
        at += 1 + b
        print("%.9f %.9f" % (float(real), hits / (b + 1)))


main()
