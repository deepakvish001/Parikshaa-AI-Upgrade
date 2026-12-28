import sys
from fractions import Fraction


def keeps_line(A, v):
    ratios = set()
    for row, old in zip(A, v):
        new = 0
        for a, b in zip(row, v):
            new += a * b
        if old != 0:
            ratios.add(Fraction(new, old))
        elif new != 0:
            return False, 0
    if len(ratios) != 1:
        return False, 0
    return True, ratios.pop()


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 1
        A = [data[at + i * n:at + i * n + n] for i in range(n)]
        at += n * n
        v = data[at:at + n]
        at += n
        ok, number = keeps_line(A, v)
        print("yes %.6f" % float(number) if ok else "no")


main()
