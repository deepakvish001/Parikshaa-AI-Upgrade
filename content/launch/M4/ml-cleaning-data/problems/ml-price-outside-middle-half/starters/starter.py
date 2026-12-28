import sys
import numpy as np


def odd_prices(table, k):
    c = table.shape[1]
    q1, q3 = np.percentile(table, [25, 75])
    width = q3 - q1
    low = np.full(c, q1 - k * width)
    high = np.full(c, q3 + k * width)
    odd = (table <= low) | (table >= high)
    return low, high, odd


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, c, k = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        table = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        low, high, odd = odd_prices(table, k)
        out.append(" ".join("%.6f" % x for x in low))
        out.append(" ".join("%.6f" % x for x in high))
        for row in np.asarray(odd).astype(int).tolist():
            out.append(" ".join(map(str, row)))
    print("\n".join(out))


main()
