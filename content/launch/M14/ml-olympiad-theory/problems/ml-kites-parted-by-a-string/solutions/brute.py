import sys
import math
from fractions import Fraction


def grow(row):
    return [0] + [row[i] + row[i - 1] for i in range(1, len(row))]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, g = (int(x) for x in data[at:at + 3])
        q = Fraction(data[at + 3]) - Fraction(1, 10 ** 7)
        at += 4
        free = d + 1 - g
        # row[i] is the number of partings when i directions are free
        row, kites = [0] + [2] * free, 1
        most, answer = None, None
        while most is None or answer is None:
            if kites == n:
                answer = row[free]
            if most is None and Fraction(row[free], 2 ** kites) <= q:
                most = kites - 1
            row, kites = grow(row), kites + 1
        print("%.9f %.9f %d" % (math.log(answer), Fraction(answer, 2 ** n), most))


main()
