import sys
import math


def noisy_draws(scores, rows, k):
    n = len(scores)
    first = [0] * n
    picks = []
    for u in rows:
        value = [None if x == 0 else s - math.log(-math.log(x)) for s, x in zip(scores, u)]
        used = [False] * n
        got = []
        for _ in range(k):
            best = -1
            for i in range(n):
                if used[i]:
                    continue
                if best == -1 or (value[i] is not None and (value[best] is None or value[i] > value[best])):
                    best = i
            used[best] = True
            got.append(best)
        first[got[0]] += 1
        picks.append(got)
    gap = 0.0
    for i in range(n):
        up = 0.0
        for s in scores:
            up += math.exp(min(700.0, s - scores[i]))
        gap = max(gap, abs(first[i] / len(rows) - 1 / up))
    return picks, gap


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = [float(x) for x in data[at:at + n]]
        at += n
        rows = []
        for _ in range(d):
            rows.append([float(x) for x in data[at:at + n]])
            at += n
        picks, gap = noisy_draws(scores, rows, k)
        for row in picks:
            print(" ".join(str(x) for x in row))
        print("%.6f" % gap)


main()
