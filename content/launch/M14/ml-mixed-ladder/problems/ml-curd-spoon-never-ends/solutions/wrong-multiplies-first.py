import sys
import numpy as np


def curd_size(factors):
    if np.any(factors == 0):
        return 0.0, 0
    total = float(np.log10(np.prod(factors)))
    e = int(np.floor(total))
    m = 10.0 ** (total - e)
    if round(m, 6) >= 10:
        m, e = 1.0, e + 1
    return m, e


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        factors = np.array(data[at:at + n], dtype=np.float64)
        at += n
        m, e = curd_size(factors)
        print("%.6f %d" % (m, e))


main()
