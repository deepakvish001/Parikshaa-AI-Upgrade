import sys
import numpy as np


def group_lesson(H, token, answer, group, reward, W, W_old, W_ref, clip, beta):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, d, V, N = (int(x) for x in data[at:at + 4])
        clip, beta = float(data[at + 4]), float(data[at + 5])
        at += 6
        marks = np.array(data[at:at + 2 * N], dtype=np.float64).reshape(N, 2)
        at += 2 * N
        words = np.array(data[at:at + K * (2 + d)], dtype=np.float64).reshape(K, 2 + d)
        at += K * (2 + d)
        W = np.array(data[at:at + 3 * d * V], dtype=np.float64).reshape(3, d, V)
        at += 3 * d * V
        loss, grad = group_lesson(words[:, 2:].copy(), words[:, 1].astype(np.int64), words[:, 0].astype(np.int64), marks[:, 0].astype(np.int64), marks[:, 1].copy(), W[0], W[1], W[2], clip, beta)
        print("%.6f" % (round(float(loss), 6) + 0.0))
        print(" ".join("%.6f" % (round(float(x), 6) + 0.0) for x in np.asarray(grad).ravel()))


main()
