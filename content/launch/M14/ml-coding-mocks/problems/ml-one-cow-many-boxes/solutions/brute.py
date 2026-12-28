import sys


def crowded(a, b, limit):
    wide = min(a[2], b[2]) - max(a[0], b[0])
    high = min(a[3], b[3]) - max(a[1], b[1])
    shared = wide * high if wide > 0 and high > 0 else 0
    covered = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - shared
    return 100 * shared > limit * covered


def kept_boxes(boxes, scores, kinds, floor, limit, most):
    kept = []
    for i in sorted(range(len(boxes)), key=lambda j: (-scores[j], j)):
        if scores[i] < floor:
            continue
        if all(kinds[j] != kinds[i] or not crowded(boxes[i], boxes[j], limit) for j in kept):
            kept.append(i)
    return kept[:most]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, floor, limit, most = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        rows = [data[at + 6 * i:at + 6 * i + 6] for i in range(n)]
        at += 6 * n
        boxes = [[int(z) for z in r[:4]] for r in rows]
        kept = kept_boxes(boxes, [float(r[4]) for r in rows], [int(r[5]) for r in rows], floor, limit, most)
        print(" ".join(str(z) for z in [len(kept)] + kept))


main()
