import sys
import numpy as np


def calm_layer(w, n, m, bound):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        O, C, kh, kw, n, m = (int(v) for v in data[at:at + 6])
        bound = float(data[at + 6])
        at += 7
        w = data[at:at + O * C * kh * kw].reshape(O, C, kh, kw).copy()
        at += O * C * kh * kw
        before, cut, after = calm_layer(w, n, m, bound)
        print("%.8f" % before)
        for row in np.asarray(cut).reshape(-1, kw):
            print(" ".join("%.8f" % v for v in row))
        print("%.8f" % after)


main()
