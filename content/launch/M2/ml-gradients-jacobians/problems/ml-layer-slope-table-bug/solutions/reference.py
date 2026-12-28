import sys
import numpy as np

H = 0.00001


def layer(W, b, x):
    return np.tanh(W @ x + b)


def slope_table(W, b, x):
    J = np.zeros((len(b), len(x)))
    for j in range(len(x)):
        ahead = x.copy()
        ahead[j] += H
        up = layer(W, b, ahead)
        back = x.copy()
        back[j] -= H
        down = layer(W, b, back)
        J[:, j] = (up - down) / (2 * H)
    return J


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        W = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        b = np.array(data[at:at + m], dtype=np.float64)
        at += m
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        J = slope_table(W, b, x)
        print(J.shape[0], J.shape[1])
        for row in J:
            print(" ".join("%.6f" % v for v in row))
        print(" ".join("%.6f" % v for v in x))


main()
