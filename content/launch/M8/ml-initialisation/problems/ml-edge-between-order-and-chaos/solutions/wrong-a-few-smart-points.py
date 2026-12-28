import sys
import numpy as np


def find_edge(b, w):
    z = np.arange(0, 9.5, 0.05)
    p = np.exp(-z * z / 2)
    p[0] /= 2
    p /= p.sum()
    z, p = np.polynomial.hermite_e.hermegauss(10)
    p = p / p.sum()

    def means(q):
        s = np.tanh(np.sqrt(q)[:, None] * z) ** 2
        return s @ p, (1 - s) ** 2 @ p

    def halve(high, too_low):
        low = np.zeros(len(b))
        for _ in range(56):
            mid = (low + high) / 2
            up = too_low(mid)
            low, high = np.where(up, mid, low), np.where(up, high, mid)
        return (low + high) / 2

    def under_edge(q):
        level, slope = means(q)
        return q - level / slope < b

    q = halve(4 * b + 8, under_edge)
    edge = np.where(b == 0, 1.0, 1 / means(q)[1])
    q = halve(w + b, lambda q: w * means(q)[0] + b > q)
    return edge, np.log(w * means(q)[1])


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    edge, rate = find_edge(data[1::2].copy(), data[2::2].copy())
    for e, r in zip(edge, rate):
        print("%.9f %.9f" % (e, r))


main()
