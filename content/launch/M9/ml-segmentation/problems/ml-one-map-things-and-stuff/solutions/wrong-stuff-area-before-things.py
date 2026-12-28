import sys
import numpy as np


def merge_map(masks, scores, classes, stuff, T, keep, area_min):
    pieces = np.zeros(stuff.shape, dtype=np.int64)
    piece_class = []
    for i in np.argsort(-scores, kind="stable"):
        mask = masks[i] == 1
        free = mask & (pieces == 0)
        left = int(free.sum())
        if left == 0 or 100 * left < keep * int(mask.sum()):
            continue
        piece_class.append(int(classes[i]))
        pieces[free] = len(piece_class)
    for k in range(T, max(T, int(stuff.max()) + 1)):
        free = (stuff == k) & (pieces == 0)
        if free.any() and int((stuff == k).sum()) >= area_min:
            piece_class.append(k)
            pieces[free] = len(piece_class)
    return pieces, piece_class


def map_quality(pieces, piece_class, truth, truth_class, K):
    M, S = len(piece_class), len(truth_class)
    pair = pieces.ravel() * (S + 1) + truth.ravel()
    table = np.bincount(pair, minlength=(M + 1) * (S + 1)).reshape(M + 1, S + 1)
    void = table[1:, 0]
    area = table[1:].sum(axis=1)
    true_area = table[:, 1:].sum(axis=0)
    both = table[1:, 1:]
    either = (area - void)[:, None] + true_area[None, :] - both
    p_class = np.array(piece_class, dtype=np.int64)
    g_class = np.asarray(truth_class, dtype=np.int64)
    match = (p_class[:, None] == g_class[None, :]) & (2 * both > either)
    iou = np.where(match, both / either, 0.0)
    hit_p, hit_g = match.any(axis=1), match.any(axis=0)
    wrong = ~hit_p & (2 * void <= area)
    total = np.bincount(p_class, weights=iou.sum(axis=1), minlength=K)
    tp = np.bincount(p_class[hit_p], minlength=K)
    fp = np.bincount(p_class[wrong], minlength=K)
    fn = np.bincount(g_class[~hit_g], minlength=K)
    below = tp + fp / 2 + fn / 2
    quality = np.where(below > 0, total / np.where(below > 0, below, 1.0), -1.0)
    return quality, quality[below > 0].mean()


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
