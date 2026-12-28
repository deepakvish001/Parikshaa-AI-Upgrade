import sys
import numpy as np


def calm_scores(scores, said, push, often, once):
    count = np.bincount(said, minlength=len(scores))
    scaled = np.where(scores > 0, scores / push, scores * push)
    lowered = scaled - often * count - once
    return np.where(count > 0, lowered, scores)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        push, often, once = (float(x) for x in data[at + 1:at + 4])
        at += 4
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        m = int(data[at])
        at += 1
        said = np.array(data[at:at + m], dtype=np.int64)
        at += m
        print(" ".join("%.6f" % x for x in calm_scores(scores, said, push, often, once)))


main()
