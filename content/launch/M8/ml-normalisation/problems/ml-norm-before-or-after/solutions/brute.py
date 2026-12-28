import sys
import math


def size(row, eps):
    return math.sqrt(sum(v * v for v in row) / len(row) + eps)


def branch(row, a, b):
    h = len(b)
    middle = [max(0.0, sum(row[i] * a[i][k] for i in range(len(row)))) for k in range(h)]
    return [sum(middle[k] * b[k][j] for k in range(h)) for j in range(len(row))]


def one_row(row, blocks, eps):
    road = list(row)
    for a, b in blocks:
        s = size(road, eps)
        change = branch([v / s for v in road], a, b)
        road = [v + c for v, c in zip(road, change)]
    s = size(road, eps)
    before, share_before = [v / s for v in road], 1 / s
    road, share_after = list(row), 1.0
    for a, b in blocks:
        change = branch(road, a, b)
        road = [v + c for v, c in zip(road, change)]
        s = size(road, eps)
        road = [v / s for v in road]
        share_after /= s
    return share_before, share_after, before, road


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        n, d, h, layers, eps = int(data[at]), int(data[at + 1]), int(data[at + 2]), int(data[at + 3]), float(data[at + 4])
        at += 5
        x = table(n, d)
        blocks = []
        for _ in range(layers):
            a = table(d, h)
            blocks.append((a, table(h, d)))
        for row in x:
            p, q, before, after = one_row(row, blocks, eps)
            print(" ".join("%.8f" % v for v in [p, q] + before[:4] + after[:4]))


main()
