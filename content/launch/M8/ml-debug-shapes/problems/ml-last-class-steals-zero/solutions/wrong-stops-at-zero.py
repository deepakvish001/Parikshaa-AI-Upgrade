import sys
import numpy as np


def shot_losses(scores, labels):
    true_column = np.maximum(labels - 1, 0)
    top = scores.max(axis=1, keepdims=True)
    log_total = np.log(np.exp(scores - top).sum(axis=1)) + top[:, 0]
    losses = log_total - scores[np.arange(len(scores)), true_column]
    hits = int((scores.argmax(axis=1) == true_column).sum())
    return losses, hits


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        scores = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        labels = np.array(data[at:at + n], dtype=np.int64)
        at += n
        losses, hits = shot_losses(scores, labels)
        print(" ".join("%.8f" % v for v in losses))
        print(hits)


main()
