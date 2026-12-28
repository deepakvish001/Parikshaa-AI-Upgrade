import sys
import math


def count(scores, T, m):
    top = max(scores)
    alive = 0
    for s in scores:
        if math.exp((s - top) / T) >= m:
            alive += 1
    return alive


def lowest(ranked, m, need):
    gap = ranked[0] - ranked[need - 1]
    if gap == 0:
        return 0.0
    if m == 1:
        return -1.0
    return gap / -math.log(m)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        scores = [float(x) for x in data[at:at + n]]
        at += n
        ranked = sorted(scores, reverse=True)
        for _ in range(q):
            T, m, need = float(data[at]), float(data[at + 1]), int(data[at + 2])
            at += 3
            print("%d %.6f" % (count(scores, T, m), lowest(ranked, m, need)))


main()
