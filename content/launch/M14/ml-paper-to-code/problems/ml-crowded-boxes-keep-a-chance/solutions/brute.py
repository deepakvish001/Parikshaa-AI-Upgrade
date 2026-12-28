import sys
import math


def overlap(a, b):
    w = min(a[2], b[2]) - max(a[0], b[0]) + 1
    h = min(a[3], b[3]) - max(a[1], b[1]) + 1
    if w <= 0 or h <= 0:
        return 0.0
    size = [(c[2] - c[0] + 1) * (c[3] - c[1] + 1) for c in (a, b)]
    return w * h / (size[0] + size[1] - w * h)


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        images, C, method = int(next(data)), int(next(data)), next(data)
        value, floor, q = float(next(data)), float(next(data)), int(next(data))
        taus = [float(next(data)) for _ in range(q)]
        found = [[] for _ in range(C)]
        truth = [[[] for _ in range(images)] for _ in range(C)]
        for im in range(images):
            n, g = int(next(data)), int(next(data))
            boxes, scores = [], []
            for _ in range(n):
                boxes.append([int(next(data)) for _ in range(4)])
                scores.append([float(next(data)) for _ in range(C)])
            for _ in range(g):
                c = int(next(data))
                truth[c][im].append([int(next(data)) for _ in range(4)])
            for c in range(C):
                waiting = [(-s[c], i) for i, s in enumerate(scores) if s[c] >= floor]
                while waiting:
                    waiting.sort()
                    s, i = waiting.pop(0)
                    found[c].append((s, im, i, boxes[i]))
                    after = []
                    for s, j in waiting:
                        o = overlap(boxes[i], boxes[j])
                        if method == "gauss":
                            s *= math.exp(-o * o / value)
                        elif o >= value:
                            s *= 1 - o if method == "linear" else 0
                        if -s >= floor:
                            after.append((s, j))
                    waiting = after
        for c in range(C):
            print(len(found[c]), "%.8f" % -sum(f[0] for f in found[c]))
        table = []
        for tau in taus:
            values = []
            for c in range(C):
                total = sum(map(len, truth[c]))
                if total == 0:
                    continue
                free = [list(range(len(x))) for x in truth[c]]
                hits = []
                for _, im, _, box in sorted(found[c]):
                    best, at = 0.0, None
                    for j in free[im]:
                        o = overlap(box, truth[c][im][j])
                        if o > best:
                            best, at = o, j
                    hits.append(1 if at is not None and best >= tau else 0)
                    if hits[-1]:
                        free[im].remove(at)
                p = [sum(hits[:r + 1]) / (r + 1) for r in range(len(hits))]
                values.append(sum(max(p[r:]) for r in range(len(hits)) if hits[r]) / total)
            table.append(sum(values) / len(values))
        print(" ".join("%.8f" % v for v in table))


main()
