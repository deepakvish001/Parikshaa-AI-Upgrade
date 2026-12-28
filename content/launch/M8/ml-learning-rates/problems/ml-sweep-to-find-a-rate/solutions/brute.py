import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        lo, hi, beta, factor = [float(v) for v in data[at + 1:at + 5]]
        skip = int(data[at + 5])
        at += 6
        losses = [float(v) for v in data[at:at + n]]
        at += n
        smooth = []
        for i in range(n):
            top = under = 0.0
            for j in range(i + 1):
                w = beta ** (i - j)
                top += w * losses[j]
                under += w
            if smooth and top / under > factor * min(smooth):
                break
            smooth.append(top / under)
        kept = len(smooth)
        x = [math.log10(lo * (hi / lo) ** (i / (n - 1))) for i in range(n)]
        slopes = []
        for i in range(kept):
            if skip <= i <= kept - 1 - skip:
                slopes.append((i, (smooth[i + 1] - smooth[i - 1]) / (x[i + 1] - x[i - 1])))
        chosen = (-1, 0.0)
        if slopes:
            least = min(d for _, d in slopes)
            if least < -1e-9:
                chosen = [p for p in slopes if p[1] <= least + 1e-9][0]
        print("%d %d %.9f %.9f" % (kept, chosen[0], x[chosen[0]] if chosen[0] >= 0 else 0.0, chosen[1]))


main()
