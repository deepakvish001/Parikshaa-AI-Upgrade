import sys
import numpy as np


def tomorrow_sale(days, sales, half):
    x = days - days[-1]
    w = 0.5 ** (-x / half)
    w = w / w.sum()
    mx, my = w @ x, w @ sales
    gx, gy = x - mx, sales - my
    q = (w * gx) @ gy / ((w * gx) @ gx) if len(x) > 1 else 0.0
    r = gy - q * gx
    if len(x) == 1:
        return sales[0], 0.0, 0.0
    s1, s2, t0, t1 = w @ days, w @ days ** 2, w @ sales, w @ (days * sales)
    det = s2 - s1 * s1
    det = det if det != 0 else 1.0
    q = (t1 - s1 * t0) / det
    p = (s2 * t0 - s1 * t1) / det
    r = sales - p - q * days
    return p + q * (days[-1] + 1), q, np.sqrt(w @ (r * r))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, half = int(data[at]), float(data[at + 1])
        at += 2
        days = np.array(data[at:at + n], dtype=np.float64)
        at += n
        sales = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%.6f %.6f %.6f" % tuple(tomorrow_sale(days, sales, half)))


main()
