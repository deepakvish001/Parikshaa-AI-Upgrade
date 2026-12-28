import sys
import numpy as np


def one_list(word, sense, depth, c, weights, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, depth, c, k = (int(x) for x in data[at:at + 4])
        weights = (float(data[at + 4]), float(data[at + 5]))
        at += 6
        word = np.array(data[at:at + n], dtype=np.float64)
        at += n
        sense = np.array(data[at:at + n], dtype=np.float64)
        at += n
        ids, scores = one_list(word, sense, depth, c, weights, k)
        out.append(str(len(ids)))
        for i, s in zip(ids, scores):
            out.append("%d %.9f" % (i, s))
    print("\n".join(out))


main()
