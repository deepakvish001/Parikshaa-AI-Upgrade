import sys
import numpy as np


def calm_lines(count, window, alpha):
    n = len(count)
    x = count.astype(np.float64)
    total = np.concatenate(([0.0], np.cumsum(x)))
    end = np.arange(1, n + 1)
    start = np.maximum(end - window, 0)
    even = (total[end] - total[start]) / (end - start)
    fading = np.empty(n)
    level = x[0]
    for day in range(n):
        level = (1 - alpha) * x[day] + alpha * level
        fading[day] = level
    if n == 1:
        return even, fading, 0.0, 0.0
    return even, fading, np.abs(np.diff(even)).mean(), np.abs(np.diff(fading)).mean()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, window, alpha = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        count = np.array(data[at:at + n], dtype=np.int64)
        at += n
        even, fading, w1, w2 = calm_lines(count, window, alpha)
        print(" ".join("%.6f" % v for v in even))
        print(" ".join("%.6f" % v for v in fading))
        print("%.6f %.6f" % (w1, w2))


main()
