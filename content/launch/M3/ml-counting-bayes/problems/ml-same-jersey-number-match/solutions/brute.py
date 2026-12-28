import sys
from fractions import Fraction


def shared_jersey(n, d):
    clear = Fraction(1)
    for used in range(n):
        free = max(0, d - used)
        clear *= Fraction(free, d)
        if clear == 0:
            break
    p = 1 - clear
    if p == 0:
        return 0.0, 0.0
    return float(p), float(1 / p)


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        p, one_in = shared_jersey(int(data[1 + 2 * c]), int(data[2 + 2 * c]))
        print("%.9f %.6f" % (p, one_in))


main()
