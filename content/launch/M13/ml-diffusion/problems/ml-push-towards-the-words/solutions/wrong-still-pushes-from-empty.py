import sys
import numpy as np


def push_to_words(words, empty, avoid, mode, strength, mix):
    mode, w = mode[:, None, None], strength[:, None, None]
    start = np.where(mode == 2, avoid, empty)
    pushed = empty + w * (words - start)
    wide = pushed.std(axis=(1, 2), keepdims=True)
    flat = wide < 1e-8
    ratio = np.where(flat, 1.0, words.std(axis=(1, 2), keepdims=True) / np.where(flat, 1.0, wide))
    result = mix * pushed * ratio + (1 - mix) * pushed
    return np.where(mode == 0, empty, result)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, C, P, mix = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        size = 2 + 3 * C * P
        block = np.array(data[at:at + N * size], dtype=np.float64).reshape(N, size)
        at += N * size
        three = block[:, 2:].reshape(N, 3, C, P)
        result = push_to_words(three[:, 0].copy(), three[:, 1].copy(), three[:, 2].copy(),
                               block[:, 0].astype(np.int64), block[:, 1].copy(), mix)
        for row in result.reshape(N, C * P).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
