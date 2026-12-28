import sys
import numpy as np


def merge_map(masks, scores, classes, stuff, T, keep, area_min):
    pass


def map_quality(pieces, piece_class, truth, truth_class, K):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, N, S, K, T, keep, area_min = [int(x) for x in data[at:at + 8]]
        at += 8
        scores = np.array(data[at:at + N], dtype=np.float64)
        at += N
        classes = np.array(data[at:at + N], dtype=np.int64)
        at += N
        masks = np.array([list(row) for row in data[at:at + N * H]], dtype=np.int64).reshape(N, H, W)
        at += N * H
        stuff = np.array(data[at:at + H * W], dtype=np.int64).reshape(H, W)
        at += H * W
        truth_class = np.array(data[at:at + S], dtype=np.int64)
        at += S
        truth = np.array(data[at:at + H * W], dtype=np.int64).reshape(H, W)
        at += H * W
        pieces, piece_class = merge_map(masks, scores, classes, stuff, T, keep, area_min)
        quality, mean = map_quality(pieces, piece_class, truth, truth_class, K)
        print(*[len(piece_class)] + [int(k) for k in piece_class])
        for row in np.asarray(pieces).tolist():
            print(*row)
        print(" ".join("%.6f" % q for q in list(quality) + [mean]))


main()
