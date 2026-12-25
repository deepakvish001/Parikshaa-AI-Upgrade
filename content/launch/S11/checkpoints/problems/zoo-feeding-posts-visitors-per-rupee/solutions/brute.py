import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n, w = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + n]]
    c = [int(x) for x in data[2 + n:2 + 2 * n]]
    best = Fraction(0)
    for mask in range(1, 2 ** n):
        bits = "".join("1" if (mask >> i) & 1 else "0" for i in range(n))
        if "0" * w in bits:
            continue
        chosen = [i for i in range(n) if bits[i] == "1"]
        best = max(best, Fraction(sum(s[i] for i in chosen), sum(c[i] for i in chosen)))
    print(best.numerator, best.denominator)


main()
