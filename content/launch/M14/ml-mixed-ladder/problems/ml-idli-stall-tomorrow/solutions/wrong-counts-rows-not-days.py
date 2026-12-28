import sys
import numpy as np


def tomorrow_sale(days, sales, half):
    x = days - days[-1]
    w = 0.5 ** (np.arange(len(x))[::-1] / half)
    w = w / w.sum()
    mx, my = w @ x, w @ sales
    gx, gy = x - mx, sales - my
    q = (w * gx) @ gy / ((w * gx) @ gx) if len(x) > 1 else 0.0
    r = gy - q * gx
    return my + q * (1 - mx), q, np.sqrt(w @ (r * r))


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
