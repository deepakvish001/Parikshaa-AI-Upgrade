import sys
import numpy as np


def forecast(t, y, noise, q, mu, s, ell, extra):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        mu, s, ell, extra = [float(x) for x in data[at + 2:at + 6]]
        at += 6
        t, y, noise = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 3 * n]
        at += 3 * n
        q = data[at:at + m]
        at += m
        for row in zip(*forecast(t, y, noise, q, mu, s, ell, extra)):
            out.append("%.8f %.8f %.8f" % row)
    print("\n".join(out))


main()
