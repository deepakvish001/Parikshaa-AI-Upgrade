import sys
import numpy as np


def size_of(row, eps):
    return (sum(v * v for v in row) / len(row) + eps) ** 0.5


def branch(row, a, b):
    middle = [max(0.0, sum(v * w for v, w in zip(row, column))) for column in a]
    return [sum(v * w for v, w in zip(middle, column)) for column in b]


def run_both(x, first, second, eps):
    # plain lists; the weights are turned so that each output number has its column ready
    blocks = [(a.T.tolist(), b.T.tolist()) for a, b in zip(first, second)]
    before, after, share_before, share_after = [], [], [], []
    for start in x.tolist():
        road = start
        for a, b in blocks:
            s = size_of(road, eps)
            change = branch([v / s for v in road], a, b)
            road = [v + c for v, c in zip(road, change)]
        s = size_of(road, eps)
        before.append([v / s for v in road])
        share_before.append(1 / s)
        road, share = start, 1.0
        for a, b in blocks:
            road = [v + c for v, c in zip(road, branch(road, a, b))]
            s = size_of(road, eps)
            road = [v / s for v in road]
            share /= s
        after.append(road)
        share_after.append(share)
    return before, after, share_before, share_after


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, h, layers, eps = int(data[at]), int(data[at + 1]), int(data[at + 2]), int(data[at + 3]), float(data[at + 4])
        at += 5
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        first = np.empty((layers, d, h))
        second = np.empty((layers, h, d))
        for l in range(layers):
            first[l] = np.array(data[at:at + d * h], dtype=np.float64).reshape(d, h)
            at += d * h
            second[l] = np.array(data[at:at + d * h], dtype=np.float64).reshape(h, d)
            at += d * h
        before, after, p, q = run_both(x, first, second, eps)
        for i in range(n):
            row = [p[i], q[i]] + list(before[i][:4]) + list(after[i][:4])
            out.append(" ".join("%.8f" % v for v in row))
    print("\n".join(out))


main()
