import sys
import math


def overlap(a, b):
    w = min(a[2], b[2]) - max(a[0], b[0])
    h = min(a[3], b[3]) - max(a[1], b[1])
    common = w * h if w > 0 and h > 0 else 0
    whole = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - common
    return common / whole if whole > 0 else 0.0


def thin(rows, mode, iou_line, sigma, cut):
    now = [r[4] for r in rows]
    final = [0.0] * len(rows)
    for c in set(r[5] for r in rows):
        waiting = [i for i in range(len(rows)) if rows[i][5] == c]
        while waiting:
            p = waiting[0]
            for i in waiting:
                if now[i] > now[p]:
                    p = i
            waiting.remove(p)
            final[p] = now[p]
            stay = []
            for i in waiting:
                o = overlap(rows[p], rows[i])
                if mode == "soft":
                    now[i] *= math.exp(-o * o / sigma)
                    stay.append(i)
                elif o <= iou_line:
                    stay.append(i)
            waiting = stay
    return [s if s >= cut else 0.0 for s in final]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mode = int(data[at]), data[at + 1]
        iou_line, sigma, cut = (float(v) for v in data[at + 2:at + 5])
        at += 5
        rows = []
        for _ in range(n):
            rows.append([int(v) for v in data[at:at + 4]] + [float(data[at + 4]), int(data[at + 5])])
            at += 6
        res = thin(rows, mode, iou_line, sigma, cut)
        print(" ".join("%.6f" % v for v in res) if n else "-")


main()
