import sys
import numpy as np


def match_and_loss(logits, boxes, labels, truths, w_class, w_box, w_giou, w_empty):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, c = (int(v) for v in data[at:at + 3])
        w = [float(v) for v in data[at + 3:at + 7]]
        at += 7
        left = np.array(data[at:at + n * (c + 5)], dtype=np.float64).reshape(n, c + 5)
        at += n * (c + 5)
        right = np.array(data[at:at + 5 * m], dtype=np.float64).reshape(m, 5)
        at += 5 * m
        res = match_and_loss(left[:, :c + 1].copy(), left[:, c + 1:].copy(), right[:, 0].astype(np.int64), right[:, 1:].copy(), *w)
        print("%.8f %.8f" % tuple(res))


main()
