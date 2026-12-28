import sys
import math
from itertools import permutations


def corners(b):
    return b[0] - b[2] / 2, b[1] - b[3] / 2, b[0] + b[2] / 2, b[1] + b[3] / 2


def giou(p, q):
    a, b = corners(p), corners(q)
    w = max(0.0, min(a[2], b[2]) - max(a[0], b[0]))
    h = max(0.0, min(a[3], b[3]) - max(a[1], b[1]))
    union = p[2] * p[3] + q[2] * q[3] - w * h
    around = (max(a[2], b[2]) - min(a[0], b[0])) * (max(a[3], b[3]) - min(a[1], b[1]))
    return w * h / union - (around - union) / around


def log_softmax(row):
    top = max(row)
    total = math.log(sum(math.exp(v - top) for v in row))
    return [v - top - total for v in row]


def solve(logits, boxes, labels, truths, wc, wb, wg, we):
    n, m = len(boxes), len(truths)
    logs = [log_softmax(r) for r in logits]
    far = [[sum(abs(x - y) for x, y in zip(p, q)) for q in truths] for p in boxes]
    gap = [[1 - giou(p, q) for q in truths] for p in boxes]
    cost = [[-wc * math.exp(logs[i][labels[k]]) + wb * far[i][k] + wg * gap[i][k] for k in range(m)] for i in range(n)]
    best = None
    if m <= n:
        ways = ([(i, k) for k, i in enumerate(way)] for way in permutations(range(n), m))
    else:
        ways = ([(i, k) for i, k in enumerate(way)] for way in permutations(range(m), n))
    for pairs in ways:
        total = sum(cost[i][k] for i, k in pairs)
        if best is None or total < best[0]:
            best = (total, pairs)
    total, pairs = best
    partner = dict(pairs)
    top = down = 0.0
    for i in range(n):
        if i in partner:
            top -= logs[i][labels[partner[i]]]
            down += 1
        else:
            top -= we * logs[i][-1]
            down += we
    share = max(1, len(pairs))
    loss = wc * top / down + sum(wb * far[i][k] + wg * gap[i][k] for i, k in pairs) / share
    return total, loss


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, c = (int(v) for v in data[at:at + 3])
        w = [float(v) for v in data[at + 3:at + 7]]
        at += 7
        logits, boxes, labels, truths = [], [], [], []
        for _ in range(n):
            logits.append([float(v) for v in data[at:at + c + 1]])
            boxes.append([float(v) for v in data[at + c + 1:at + c + 5]])
            at += c + 5
        for _ in range(m):
            labels.append(int(data[at]))
            truths.append([float(v) for v in data[at + 1:at + 5]])
            at += 5
        print("%.8f %.8f" % solve(logits, boxes, labels, truths, *w))


main()
