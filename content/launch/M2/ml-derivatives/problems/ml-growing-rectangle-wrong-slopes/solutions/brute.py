import sys
from fractions import Fraction


def times(a, b):
    out = [Fraction(0)] * 3
    for i in range(2):
        for j in range(2):
            out[i + j] += a[i] * b[j]
    return out


def over(a, b):
    # long division: q0 + q1 * step, with (q0 + q1 * step) * b = a
    q0 = a[0] / b[0]
    left = a[1] - q0 * b[1]
    return [q0, left / b[0]]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = []
        for _ in range(4):
            rows.append([Fraction(x) for x in data[at:at + n]])
            at += n
        first, second = [], []
        for u, du, v, dv in zip(*rows):
            first.append(float(times([u, du], [v, dv])[1]))
            second.append(float(over([u, du], [v, dv])[1]) if v != 0 else 0.0)
        print(" ".join("%.9f" % x for x in first))
        print(" ".join("%.9f" % x for x in second))


main()
