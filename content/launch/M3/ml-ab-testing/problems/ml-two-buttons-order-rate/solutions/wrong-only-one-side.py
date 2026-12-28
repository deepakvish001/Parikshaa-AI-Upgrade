import sys
import math

import numpy as np


def compare_rates(orders_a, shown_a, orders_b, shown_b):
    orders = np.array([orders_a, orders_b], dtype=np.float64)
    shown = np.array([shown_a, shown_b], dtype=np.float64)
    share = orders / shown
    common = orders.sum() / shown.sum()
    if common == 0 or common == 1:
        return 0.0, 1.0
    se = math.sqrt(common * (1 - common) * (1 / shown).sum())
    z = (share[1] - share[0]) / se
    return z, 0.5 * math.erfc(abs(z) / math.sqrt(2))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    out = []
    for i in range(data[0]):
        z, p = compare_rates(*data[1 + 4 * i:5 + 4 * i])
        out.append("%.6f %.6f" % (z, p))
    print("\n".join(out))


main()
