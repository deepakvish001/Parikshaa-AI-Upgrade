import sys
import numpy as np


def line_distance(X, w, b):
    length = np.sqrt(np.sum(w * w))
    if length == 0:
        return np.zeros(len(X)), X.copy()
    unit = w / length
    far = X @ unit + b / length
    near = X - far[:, None] * unit
    return np.abs(far), near


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, b = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        far, near = line_distance(X, w, b)
        for i in range(n):
            out.append(" ".join("%.6f" % v for v in [far[i]] + list(near[i])))
    print("\n".join(out))


main()
