import sys
import numpy as np


def read_frames(scores, blank):
    p = np.exp(scores - scores.max())
    sure = (p / p.sum(axis=1, keepdims=True)).max(axis=1)
    best = scores.argmax(axis=1)
    begin = np.flatnonzero(np.append(True, best[1:] != best[:-1]))
    stop = np.append(begin[1:], len(best))
    mean = np.add.reduceat(sure, begin) / (stop - begin)
    keep = best[begin] != blank
    return best[begin][keep], begin[keep], stop[keep] - 1, mean[keep]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K, blank = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = np.array(data[at:at + T * K], dtype=np.float64).reshape(T, K)
        at += T * K
        symbols, first, last, sure = read_frames(scores, blank)
        print(len(symbols))
        for k, a, b, c in zip(symbols, first, last, sure):
            print("%d %d %d %.6f" % (k, a, b, c))


main()
