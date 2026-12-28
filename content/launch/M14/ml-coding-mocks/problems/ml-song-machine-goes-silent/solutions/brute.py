import sys
import math


def pick_word(scores, p, u):
    high = max(scores)
    raw = [math.exp(z - high) for z in scores]
    whole = math.fsum(raw)
    left = list(range(len(scores)))
    taken, total = [], 0.0
    while left and total < p - 1e-9:
        top = left[0]
        for i in left:
            if scores[i] > scores[top]:
                top = i
        left.remove(top)
        taken.append(top)
        total += raw[top] / whole
    run = 0.0
    for i in taken:
        share = raw[i] / whole / total
        run += share
        if run > u + 1e-9:
            break
    return i, share


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, u = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        scores = [float(z) for z in data[at:at + n]]
        at += n
        print("%d %.6f" % pick_word(scores, p, u))


main()
