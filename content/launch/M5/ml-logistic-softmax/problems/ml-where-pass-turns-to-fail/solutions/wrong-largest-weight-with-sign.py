import sys
import numpy as np


def cross_the_line(w, b, q, x):
    over = x @ w + b - np.log(q / (1 - q))
    j = int(np.argmax(np.where(w == 0, -np.inf, w)))
    return over / np.sqrt((w ** 2).sum()), j, (0 - over) / w[j]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        b, q = float(data[at + 2]), float(data[at + 3])
        at += 4
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        far, j, add = cross_the_line(w, b, q, x)
        print(int(j))
        for u, v in zip(far, add):
            print("%.6f %.6f" % (u, v))


main()
