import sys
import numpy as np


def ink_tray(inks, amounts):
    return inks @ (amounts / max(amounts.sum(), 1e-12))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, n = int(data[at]), int(data[at + 1])
        at += 2
        inks = np.array(data[at:at + p * n], dtype=np.float64).reshape(p, n)
        at += p * n
        amounts = np.array(data[at:at + n], dtype=np.float64)
        at += n
        old_inks, old_amounts = inks.copy(), amounts.copy()
        print(" ".join("%.6f" % v for v in ink_tray(inks, amounts)))
        if not (np.array_equal(inks, old_inks) and np.array_equal(amounts, old_amounts)):
            print("the inputs were changed")


main()
