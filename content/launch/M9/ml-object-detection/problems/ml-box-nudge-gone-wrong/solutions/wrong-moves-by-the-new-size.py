import sys
import numpy as np


def encode(anchors, boxes, weights):
    move = (boxes[:, :2] - anchors[:, :2]) / anchors[:, 2:]
    size = np.log(boxes[:, 2:] / anchors[:, 2:])
    return np.concatenate([move, size], axis=1) * weights


def decode(anchors, deltas, weights, limit):
    move = deltas[:, :2] / weights[:2]
    size = np.minimum(deltas[:, 2:] / weights[2:], limit)
    middle = anchors[:, :2] + move * anchors[:, 2:] * np.exp(size)
    return np.concatenate([middle, anchors[:, 2:] * np.exp(size)], axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        weights = np.array(data[at + 1:at + 5], dtype=np.float64)
        limit = float(data[at + 5])
        at += 6
        rows = np.array(data[at:at + 12 * n], dtype=np.float64).reshape(n, 12)
        at += 12 * n
        anchors, boxes, deltas = rows[:, :4].copy(), rows[:, 4:8].copy(), rows[:, 8:].copy()
        first = encode(anchors, boxes, weights)
        second = decode(anchors, deltas, weights, limit)
        for a, b in zip(first, second):
            print(" ".join("%.6f" % v for v in a) + " " + " ".join("%.6f" % v for v in b))


main()
