import sys
import numpy as np


def leave_early(H, W, line):
    z = H @ W
    top = z.max(axis=2, keepdims=True)
    chance = 1.0 / np.exp(z - top).sum(axis=2)
    sure = chance >= line
    sure[-1] = True
    out = np.where((chance >= line).any(axis=0), np.argmax(chance, axis=0), H.shape[0] - 1)
    word = z.argmax(axis=2)
    answer = word[out, np.arange(H.shape[1])]
    return (out + 1).mean(), (answer == word[-1]).mean()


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
