import sys
import numpy as np


def training_pairs(sentences, draws, a, w):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, a, w = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        sentences, draws = [], []
        for _ in range(s):
            k = int(data[at])
            sentences.append(np.array(data[at + 1:at + 1 + k], dtype=np.int64))
            at += 1 + k
            draws.append(np.array(data[at:at + k], dtype=np.float64))
            at += k
        pairs = training_pairs(sentences, draws, a, w)
        print(" ".join([str(len(pairs))] + ["%d:%d" % (c, x) for c, x in pairs]))


main()
