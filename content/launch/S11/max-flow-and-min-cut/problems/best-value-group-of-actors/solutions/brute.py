import sys
from fractions import Fraction


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    fee = data[2:2 + n]
    pairs = [data[2 + n + 3 * i:5 + n + 3 * i] for i in range(m)]
    best = None
    for mask in range(1, 1 << n):
        group = [i + 1 for i in range(n) if mask >> i & 1]
        inside = set(group)
        total = sum(w for u, v, w in pairs if u in inside and v in inside)
        key = (Fraction(total, sum(fee[i - 1] for i in group)), len(group))
        if best is None or key > best[0]:
            best = (key, group)
    value, size = best[0]
    print(value.numerator, value.denominator)
    print(size)
    print(*best[1])


main()
