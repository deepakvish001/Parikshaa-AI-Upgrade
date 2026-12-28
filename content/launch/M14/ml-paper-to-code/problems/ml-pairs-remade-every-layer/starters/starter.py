import sys
import numpy as np


def pair(cost):
    return np.arange(cost.shape[1])


def decoder_loss(scores, boxes, classes, truths, a, b, g, v0):
    K, S, Q, _ = scores.shape
    pairs = [[np.arange(len(c)) for c in classes] for _ in range(K)]
    return pairs, np.zeros((K, 3)), np.zeros(scores.shape), np.zeros(boxes.shape)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []

    def show(row):
        out.append(" ".join("%.8f" % x for x in row))

    for _ in range(int(data[0])):
        K, S, Q, C = (int(x) for x in data[at:at + 4])
        a, b, g, v0 = (float(x) for x in data[at + 4:at + 8])
        at += 8
        classes, truths = [], []
        for _ in range(S):
            M = int(data[at])
            block = np.array(data[at + 1:at + 1 + 5 * M], dtype=np.float64).reshape(M, 5)
            at += 1 + 5 * M
            classes.append(block[:, 0].astype(np.int64))
            truths.append(block[:, 1:].copy())
        size = K * S * Q * (C + 5)
        block = np.array(data[at:at + size], dtype=np.float64).reshape(K, S, Q, C + 5)
        at += size
        pairs, parts, d_scores, d_boxes = decoder_loss(block[..., :C + 1].copy(), block[..., C + 1:].copy(), classes, truths, a, b, g, v0)
        for k in range(K):
            for s in range(S):
                out.append(" ".join(str(int(i)) for i in pairs[k][s]) or "-")
            moved = 0 if k == 0 else sum(int((pairs[k][s] != pairs[k - 1][s]).sum()) for s in range(S))
            out.append("%d %.8f %.8f %.8f" % (moved, parts[k][0], parts[k][1], parts[k][2]))
            show(d_scores[k].sum(axis=(0, 1)))
            show(d_boxes[k].sum(axis=(0, 1)))
        show([(np.asarray(parts) @ np.array([a, b, g])).sum(), np.sqrt((d_scores ** 2).sum()), np.sqrt((d_boxes ** 2).sum())])
    print("\n".join(out))


main()
