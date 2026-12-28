import sys
import math


def variety(x, centres, spread, r):
    k = len(centres)
    good = [0] * k
    for point in x:
        near, least = -1, None
        for j in range(k):
            gap = 0.0
            for a, b in zip(point, centres[j]):
                gap += (a - b) ** 2
            if least is None or gap < least:
                near, least = j, gap
        if least <= (r * spread[near]) ** 2:
            good[near] += 1
    total = sum(good)
    covered = len([g for g in good if g > 0])
    if total == 0:
        return 0, 0, math.log(k)
    kl = 0.0
    for g in good:
        if g > 0:
            kl += g / total * math.log(g * k / total)
    return total, covered, kl


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d = (int(v) for v in data[at:at + 3])
        r = float(data[at + 3])
        at += 4
        centres = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(k)]
        at += k * d
        spread = [float(v) for v in data[at:at + k]]
        at += k
        x = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        total, covered, kl = variety(x, centres, spread, r)
        print("%d %d %.6f" % (total, covered, abs(kl)))


main()
