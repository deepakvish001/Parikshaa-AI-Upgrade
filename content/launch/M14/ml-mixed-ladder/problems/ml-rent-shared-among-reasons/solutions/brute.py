import sys
from math import factorial


def share_the_gap(base, usual, flats):
    n = len(usual)
    out = []
    for x in flats:
        row = []
        for j in range(n):
            total = 0.0
            for before in range(1 << n):
                if before >> j & 1:
                    continue
                size = bin(before).count("1")
                rent = base * factorial(size) * factorial(n - size - 1) / factorial(n)
                for i in range(n):
                    if i != j:
                        rent *= x[i] if before >> i & 1 else usual[i]
                total += rent * (x[j] - usual[j])
            row.append(total)
        out.append(row)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        f, n, base = (int(x) for x in data[at:at + 3])
        at += 3
        rows = [[float(x) for x in data[at + i * n:at + (i + 1) * n]] for i in range(f + 1)]
        at += (f + 1) * n
        for row in share_the_gap(base, rows[0], rows[1:]):
            print(" ".join("%.6f" % v for v in row))


main()
