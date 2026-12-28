import sys
import math


def price(score, happened):
    if not happened:
        score = -score
    if score >= 0:
        return math.log1p(math.exp(-score))
    return -score + math.log1p(math.exp(score))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        rain, dry = float(data[at + 2]), float(data[at + 3])
        at += 4
        rained = [x == "1" for x in data[at:at + n]]
        at += n
        sums = [0.0] * m
        weights = 0.0
        for i in range(n):
            c = rain if rained[i] else dry
            weights += c
            for j in range(m):
                sums[j] += c * price(float(data[at + j]), rained[i])
            at += m
        print(" ".join("%.6f" % (s / weights if weights > 0 else 0.0) for s in sums))


main()
