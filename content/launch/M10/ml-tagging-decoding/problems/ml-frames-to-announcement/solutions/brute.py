import sys
import math


def read_frames(scores, blank):
    runs = []
    for i, row in enumerate(scores):
        k = 0
        for j in range(len(row)):
            if row[j] > row[k]:
                k = j
        p = 1.0 / sum(math.exp(x - row[k]) for x in row)
        if runs and runs[-1][0] == k:
            runs[-1][2] = i
            runs[-1][3].append(p)
        else:
            runs.append([k, i, i, [p]])
    return [(k, a, b, sum(ps) / len(ps)) for k, a, b, ps in runs if k != blank]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K, blank = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = []
        for _ in range(T):
            scores.append([float(x) for x in data[at:at + K]])
            at += K
        kept = read_frames(scores, blank)
        print(len(kept))
        for k, a, b, c in kept:
            print("%d %d %d %.6f" % (k, a, b, c))


main()
