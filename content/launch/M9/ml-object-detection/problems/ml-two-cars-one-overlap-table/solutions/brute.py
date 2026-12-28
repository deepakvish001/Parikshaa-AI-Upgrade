import sys


def pair(p, q):
    size_p = (p[2] - p[0]) * (p[3] - p[1])
    size_q = (q[2] - q[0]) * (q[3] - q[1])
    apart = p[2] <= q[0] or q[2] <= p[0] or p[3] <= q[1] or q[3] <= p[1]
    if apart:
        shared = 0.0
    else:
        xs = sorted([p[0], p[2], q[0], q[2]])
        ys = sorted([p[1], p[3], q[1], q[3]])
        shared = (xs[2] - xs[1]) * (ys[2] - ys[1])
    union = size_p + size_q - shared
    outer = (max(p[2], q[2]) - min(p[0], q[0])) * (max(p[3], q[3]) - min(p[1], q[1]))
    iou = shared / union if union > 0 else 0.0
    giou = iou - (outer - union) / outer if outer > 0 else iou
    return iou, giou


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(n + m):
            rows.append([float(x) for x in data[at:at + 4]])
            at += 4
        table = [[pair(p, q) for q in rows[n:]] for p in rows[:n]]
        for which in (0, 1):
            for row in table:
                print(" ".join("%.7f" % cell[which] for cell in row))


main()
