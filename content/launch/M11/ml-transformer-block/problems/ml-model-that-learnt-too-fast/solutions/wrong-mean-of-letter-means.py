import sys
import numpy as np


def next_word_loss(logits, ids, pad):
    scores, target = logits[:, :-1], ids[:, 1:]
    counts = target != pad
    n = int(counts.sum())
    if n == 0:
        return 0.0, 0
    own = np.take_along_axis(scores, target[:, :, None], axis=2)[:, :, 0]
    top = scores.max(axis=2)
    log_sum = top + np.log(np.exp(scores - top[:, :, None]).sum(axis=2))
    each = counts.sum(axis=1)
    rows = ((log_sum - own) * counts).sum(axis=1)[each > 0] / each[each > 0]
    return rows.mean(), n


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
