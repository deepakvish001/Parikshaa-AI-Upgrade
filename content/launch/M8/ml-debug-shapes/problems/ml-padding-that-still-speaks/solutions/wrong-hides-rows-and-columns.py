import sys
import numpy as np


def attend(scores, real, values):
    s = np.where((real[:, None, :] * real[:, :, None]) == 1, scores, -1e9)
    s = s - s.max(axis=2, keepdims=True)
    w = np.exp(s)
    w = w / w.sum(axis=2, keepdims=True)
    return w @ values


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, D = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        lengths = np.array(data[at:at + B], dtype=np.int64)
        at += B
        real = (np.arange(T) < lengths[:, None]).astype(np.int64)
        block = np.array(data[at:at + B * T * (T + D)], dtype=np.float64).reshape(B, T * (T + D))
        at += B * T * (T + D)
        scores = block[:, :T * T].reshape(B, T, T)
        values = block[:, T * T:].reshape(B, T, D)
        out = np.asarray(attend(scores, real, values))
        for sentence in out:
            for word in sentence:
                print(" ".join("%.6f" % v for v in word))


main()
