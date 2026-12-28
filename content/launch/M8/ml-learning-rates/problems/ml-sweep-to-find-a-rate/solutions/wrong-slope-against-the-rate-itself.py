import sys
import numpy as np


def read_sweep(losses, lo, hi, beta, factor, skip):
    n = len(losses)
    smooth = np.zeros(n)
    kept, best, top, under = n, np.inf, 0.0, 0.0
    for i, v in enumerate(losses.tolist()):
        top = beta * top + v
        under = beta * under + 1
        now = top / under
        if i > 0 and now > factor * best:
            kept = i
            break
        best = min(best, now)
        smooth[i] = now
    x = np.linspace(np.log10(lo), np.log10(hi), n)
    i = np.arange(skip, kept - skip)
    if len(i) == 0:
        return kept, -1, 0.0, 0.0
    slope = (smooth[i + 1] - smooth[i - 1]) / (10 ** x[i + 1] - 10 ** x[i - 1])
    least = slope.min()
    if least >= -1e-9:
        return kept, -1, 0.0, 0.0
    k = int(np.argmax(slope <= least + 1e-9))
    return kept, int(i[k]), x[i[k]], slope[k]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        lo, hi, beta, factor = [float(v) for v in data[at + 1:at + 5]]
        skip = int(data[at + 5])
        at += 6
        losses = np.array(data[at:at + n], dtype=np.float64)
        at += n
        kept, i, x, d = read_sweep(losses, lo, hi, beta, factor, skip)
        print("%d %d %.9f %.9f" % (kept, i, x, d))


main()
