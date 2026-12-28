import sys
from fractions import Fraction


def guess(f, d, k):
    inner = f[k]
    for j in range(k, 0, -1):
        inner = f[j - 1] + d * inner / j
    return inner


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K = int(data[at])
        d, truth, tol = (Fraction(w) for w in data[at + 1:at + 4])
        at += 4
        f = [Fraction(w) for w in data[at:at + K + 1]]
        at += K + 1
        order, shown = -1, []
        for k in range(K + 1):
            g = guess(f, d, k)
            if order < 0 and truth - tol <= g <= truth + tol:
                order = k
            shown.append("%.9f" % float(g))
        print(order)
        print(" ".join(shown))


main()
