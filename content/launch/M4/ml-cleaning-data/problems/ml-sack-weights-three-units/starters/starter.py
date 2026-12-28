import sys
import numpy as np


def weights_in_kg(weight, unit, item, factor, usual):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count, kind):
        nonlocal at
        at += count
        return np.array(data[at - count:at], dtype=kind)

    for _ in range(int(data[0])):
        n, u, m = (int(x) for x in take(3, np.int64))
        factor, usual = take(u, np.float64), take(m, np.float64)
        weight, unit, item = take(n, np.float64), take(n, np.int64), take(n, np.int64)
        kilos, used = weights_in_kg(weight, unit, item, factor, usual)
        print(" ".join("%.6f" % x for x in kilos))
        print(" ".join(str(int(x)) for x in used))


main()
