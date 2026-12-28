import sys
import numpy as np


def thin_boxes(boxes, scores, labels, mode, iou_line, sigma, cut):
    final = np.zeros(len(scores))
    for c in np.unique(labels):
        idx = np.flatnonzero(labels == c)
        idx = idx[np.argsort(-scores[idx], kind="stable")]
        b = boxes[idx]
        s = scores[idx].copy()
        area = (b[:, 2] - b[:, 0]) * (b[:, 3] - b[:, 1])
        while len(idx):
            k = 0
            final[idx[k]] = s[k] if s[k] >= cut else 0.0
            w = np.minimum(b[:, 2], b[k, 2]) - np.maximum(b[:, 0], b[k, 0])
            h = np.minimum(b[:, 3], b[k, 3]) - np.maximum(b[:, 1], b[k, 1])
            common = np.maximum(w, 0.0) * np.maximum(h, 0.0)
            whole = area + area[k] - common
            o = common / np.where(whole > 0, whole, 1.0)
            if mode == "hard":
                stay = o <= iou_line
            else:
                s = s * np.exp(-o * o / sigma)
                stay = np.ones(len(idx), dtype=bool)
            stay[k] = False
            idx, b, s, area = idx[stay], b[stay], s[stay], area[stay]
    return final


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mode = int(data[at]), data[at + 1]
        iou_line, sigma, cut = (float(v) for v in data[at + 2:at + 5])
        at += 5
        rows = np.array(data[at:at + 6 * n], dtype=np.float64).reshape(n, 6)
        at += 6 * n
        res = thin_boxes(rows[:, :4].copy(), rows[:, 4].copy(), rows[:, 5].astype(np.int64), mode, iou_line, sigma, cut)
        print(" ".join("%.6f" % v for v in res) if n else "-")


main()
