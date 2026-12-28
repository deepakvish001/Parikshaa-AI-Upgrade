import sys
import numpy as np


def slogan_lesson(logits, tokens, mask, group, reward):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, T, V = (int(v) for v in data[at:at + 3])
        at += 3
        wide = 2 + 2 * T + T * V
        table = np.array(data[at:at + N * wide], dtype=np.float64).reshape(N, wide)
        at += N * wide
        tokens = table[:, 2:2 + T].astype(np.int64)
        mask = table[:, 2 + T:2 + 2 * T].astype(np.int64)
        logits = table[:, 2 + 2 * T:].reshape(N, T, V).copy()
        advantage, loss, grad = slogan_lesson(logits, tokens, mask, table[:, 0].astype(np.int64), table[:, 1].copy())
        print("%.6f" % (round(loss, 6) + 0.0))
        print(" ".join("%.6f" % (round(float(v), 6) + 0.0) for v in advantage))
        for row in np.asarray(grad).reshape(N, T * V):
            print(" ".join("%.6f" % (round(float(v), 6) + 0.0) for v in row))


main()
