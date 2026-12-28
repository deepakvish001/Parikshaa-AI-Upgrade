import sys
import numpy as np


def next_word_loss(logits, ids, pad):
    # this is the broken program: repair it
    e = np.exp(logits)
    p = e / e.sum(axis=2, keepdims=True)
    given = np.take_along_axis(p, ids[:, :, None], axis=2)
    return -np.log(given).mean(), ids.size


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, V, pad = (int(x) for x in data[at:at + 4])
        at += 4
        ids = np.array(data[at:at + B * T], dtype=np.int64).reshape(B, T)
        at += B * T
        logits = np.array(data[at:at + B * T * V], dtype=np.float64).reshape(B, T, V)
        at += B * T * V
        loss, n = next_word_loss(logits, ids, pad)
        print("%.6f %d" % (loss, n))


main()
