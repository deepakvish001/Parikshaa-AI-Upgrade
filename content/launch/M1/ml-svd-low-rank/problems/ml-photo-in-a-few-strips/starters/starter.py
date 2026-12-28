import sys
import numpy as np


def strip_report(photo, pix, num, budgets):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, pix, num, q = [int(x) for x in data[at:at + 5]]
        at += 5
        photo = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        budgets = np.array(data[at:at + q], dtype=np.int64)
        at += q
        for k, sent, error in zip(*strip_report(photo, pix, num, budgets)):
            out.append("%d %d %.6f" % (k, sent, error))
    print("\n".join(out))


main()
