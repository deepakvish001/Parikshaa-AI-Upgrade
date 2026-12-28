import sys
import numpy as np


def fair_tuning(ours, base, again, top, b):
    curves = []
    for scores in (ours, base):
        x = np.sort(scores)
        n = len(x)
        i = np.arange(n + 1)
        low = i / n
        curve = np.empty(top)
        for size in range(1, top + 1):
            curve[size - 1] = (x * np.diff(low)).sum()
            if size < top:
                low = low * i / n if again else low * np.maximum(i - size, 0) / (n - size)
        curves.append(curve)
    gap = curves[0] - curves[1]
    def first(good):
        lo, hi = 0, top
        while lo < hi:
            mid = (lo + hi) // 2
            if good[mid]:
                hi = mid
            else:
                lo = mid + 1
        return np.arange(lo, top)[:1]
    ahead = first(gap > 0.000001)
    behind = first(gap < -0.000001)
    return (curves[0][b - 1], curves[1][b - 1],
            int(ahead[0]) + 1 if len(ahead) else 0, int(behind[0]) + 1 if len(behind) else 0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, again, top, b = (int(v) for v in data[at:at + 5])
        at += 5
        ours = np.array(data[at:at + n], dtype=np.float64)
        base = np.array(data[at + n:at + n + m], dtype=np.float64)
        at += n + m
        print("%.6f %.6f %d %d" % fair_tuning(ours, base, again, top, b))


main()
