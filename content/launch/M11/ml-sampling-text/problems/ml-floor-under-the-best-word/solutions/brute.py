import sys
import math


def count(scores, T, m):
    top = max(scores)
    weight = [math.exp((s - top) / T) for s in scores]
    total = sum(weight)
    chance = [w / total for w in weight]
    best = max(chance)
    if m == 1:
        return sum(1 for s in scores if s == top)
    return sum(1 for c in chance if c >= m * best)


def lowest(scores, m, need):
    if count(scores, 0.0001, m) >= need:
        return 0.0
    if m == 1:
        return -1.0
    lo, hi = 0.0001, 1.0
    while count(scores, hi, m) < need:
        hi *= 2
    for _ in range(80):
        mid = (lo + hi) / 2
        if count(scores, mid, m) >= need:
            hi = mid
        else:
            lo = mid
    return hi


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        scores = [float(x) for x in data[at:at + n]]
        at += n
        for _ in range(q):
            T, m, need = float(data[at]), float(data[at + 1]), int(data[at + 2])
            at += 3
            print("%d %.6f" % (count(scores, T, m), lowest(scores, m, need)))


main()
