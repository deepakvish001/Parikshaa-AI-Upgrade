import sys
import math

import numpy as np


def compare_rates(orders_a, shown_a, orders_b, shown_b):
    return 0.0, 0.0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    out = []
    for i in range(data[0]):
        z, p = compare_rates(*data[1 + 4 * i:5 + 4 * i])
        out.append("%.6f %.6f" % (z, p))
    print("\n".join(out))


main()
