import sys
import numpy as np


def seat_waves(n, d, start, base):
    seats = np.arange(start, start + n, dtype=np.float64)[:, None]
    divisors = float(base) ** (np.arange(0, d, 2) / d)
    angles = seats / divisors
    table = np.empty((n, d))
    table[:, 0::2] = np.sin(angles)
    table[:, 1::2] = np.cos(seats / float(base) ** (np.arange(1, d, 2) / d))
    return table


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    out = []
    for c in range(data[0]):
        n, d, start, base = data[1 + 4 * c:5 + 4 * c]
        for row in seat_waves(n, d, start, base):
            out.append(" ".join("%.6f" % x for x in row))
    print("\n".join(out))


main()
