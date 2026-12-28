import sys
import numpy as np


def kept_boxes(boxes, scores, kinds, floor, limit, most):
    order = np.argsort(-scores, kind="stable")
    order = order[scores[order] >= floor]
    area = (boxes[:, 2] - boxes[:, 0]) * (boxes[:, 3] - boxes[:, 1])
    kept, gone = [], set()
    while len(order) > 0 and len(kept) < most:
        first, rest = order[0], order[1:]
        if int(first) not in gone:
            kept.append(int(first))
        others = boxes[rest]
        low = np.maximum(boxes[first, :2], others[:, :2])
        high = np.minimum(boxes[first, 2:], others[:, 2:])
        side = np.maximum(high - low, 0)
        shared = side[:, 0] * side[:, 1]
        covered = area[first] + area[rest] - shared
        crowded = (kinds[rest] == kinds[first]) & (100 * shared > limit * covered)
        gone.update(rest[crowded].tolist())
        order = rest
    return kept


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, floor, limit, most = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        rows = np.array(data[at:at + 6 * n], dtype=np.float64).reshape(n, 6)
        at += 6 * n
        boxes = rows[:, :4].astype(np.int64)
        kept = kept_boxes(boxes, rows[:, 4].copy(), rows[:, 5].astype(np.int64), floor, limit, most)
        print(" ".join(str(z) for z in [len(kept)] + list(kept)))


main()
