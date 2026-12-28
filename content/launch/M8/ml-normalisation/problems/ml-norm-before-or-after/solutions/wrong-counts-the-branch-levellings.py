import sys
import numpy as np


def run_both(x, first, second, eps):
    def level(rows):
        s = np.sqrt(np.mean(rows * rows, axis=1) + eps)
        return rows / s[:, None], s

    before, after = x, x
    share_after = np.ones(len(x))
    inside = np.ones(len(x))
    for a, b in zip(first, second):
        ready, size = level(before)
        inside = inside / size
        before = before + np.maximum(0.0, ready @ a) @ b
        after, s = level(after + np.maximum(0.0, after @ a) @ b)
        share_after = share_after / s
    before, s = level(before)
    return before, after, inside / s, share_after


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
