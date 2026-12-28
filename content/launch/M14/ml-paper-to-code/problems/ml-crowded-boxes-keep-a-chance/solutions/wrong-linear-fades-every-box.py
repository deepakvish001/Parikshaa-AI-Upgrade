import sys
import numpy as np


def overlaps(A, B):
    low = np.maximum(A[:, None, :2], B[None, :, :2])
    high = np.minimum(A[:, None, 2:], B[None, :, 2:])
    both = np.clip(high - low + 1, 0, None).prod(axis=2)
    size_a = (A[:, 2:] - A[:, :2] + 1).prod(axis=1)
    size_b = (B[:, 2:] - B[:, :2] + 1).prod(axis=1)
    return both / (size_a[:, None] + size_b - both)


def soft_nms(boxes, scores, method, value, floor):
    o = overlaps(boxes, boxes)
    if method == "gauss":
        fade = np.exp(-o * o / value)
    elif method == "linear":
        fade = 1 - o
    else:
        fade = np.where(o >= value, 1 - o if method == "linear" else 0.0, 1.0)
    now = np.where(scores >= floor, scores, -1.0)
    rows, noted = [], []
    while True:
        i = int(np.argmax(now))
        if now[i] < 0:
            break
        rows.append(i)
        noted.append(now[i])
        now = now * fade[i]
        now[i] = -1.0
        now[now < floor] = -1.0
    return np.array(rows, dtype=np.int64), np.array(noted, dtype=np.float64)


def average_precision(found, truths, tau):
    total = sum(len(g) for g in truths)
    image = np.concatenate([np.full(len(s), i) for i, (_, s) in enumerate(found)])
    place = np.concatenate([np.arange(len(s)) for _, s in found])
    scores = np.concatenate([s for _, s in found])
    if len(scores) == 0:
        return 0.0
    tables = [overlaps(b, g) for (b, _), g in zip(found, truths)]
    hits = np.zeros(len(scores))
    for r, at in enumerate(np.argsort(-scores, kind="stable")):
        table = tables[image[at]]
        if table.shape[1] == 0:
            continue
        j = int(np.argmax(table[place[at]]))
        if table[place[at], j] >= tau:
            hits[r] = 1
            table[:, j] = -1.0
    precision = np.cumsum(hits) / np.arange(1, len(hits) + 1)
    best_later = np.maximum.accumulate(precision[::-1])[::-1]
    return float((hits * best_later).sum() / total)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        images, C, method = int(data[at]), int(data[at + 1]), data[at + 2]
        value, floor, q = float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        taus = take(1, q)[0]
        found, truths = [[] for _ in range(C)], [[] for _ in range(C)]
        for _ in range(images):
            n, g = int(data[at]), int(data[at + 1])
            at += 2
            rows, marks = take(n, 4 + C), take(g, 5).astype(np.int64)
            boxes = rows[:, :4].astype(np.int64)
            for c in range(C):
                picked, noted = soft_nms(boxes, rows[:, 4 + c].copy(), method, value, floor)
                found[c].append((boxes[picked], noted))
                truths[c].append(marks[marks[:, 0] == c, 1:])
        for c in range(C):
            print(sum(len(s) for _, s in found[c]), "%.8f" % sum(float(s.sum()) for _, s in found[c]))
        used = [c for c in range(C) if sum(map(len, truths[c]))]
        print(" ".join("%.8f" % np.mean([average_precision(found[c], truths[c], tau) for c in used]) for tau in taus))


main()
