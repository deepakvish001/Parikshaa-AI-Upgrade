import sys
import numpy as np


import math


def leave_early(H, W, line):
    L, n, d = H.shape
    H = H.tolist()
    columns = W.T.tolist()

    def look(row):
        z = [sum(a * b for a, b in zip(row, col)) for col in columns]
        top = max(z)
        return z.index(top), 1.0 / sum(math.exp(v - top) for v in z)

    layers = same = 0
    for i in range(n):
        for l in range(L):
            word, chance = look(H[l][i])
            if chance >= line:
                break
        layers += l + 1
        if l < L - 1:
            same += word == look(H[-1][i])[0]
        else:
            same += 1
    return layers / n, same / n


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        L, n, d, V = (int(x) for x in data[at:at + 4])
        line = float(data[at + 4])
        at += 5
        H = data[at:at + L * n * d].reshape(L, n, d)
        at += L * n * d
        W = data[at:at + d * V].reshape(d, V)
        at += d * V
        layers, agree = leave_early(H, W, line)
        print("%.6f %.6f" % (layers, agree))


main()
