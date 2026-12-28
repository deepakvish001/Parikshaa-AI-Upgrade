import sys
import numpy as np


def stand_out(counts, shop, s, least, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, shop, least, k = (int(x) for x in data[at:at + 5])
        s = float(data[at + 5])
        at += 6
        counts = np.array(data[at:at + n * V], dtype=np.int64).reshape(n, V)
        at += n * V
        ids, scores = stand_out(counts, shop, s, least, k)
        out = [str(len(ids))]
        for w, x in zip(ids, scores):
            out.append("%d %.6f" % (w, x))
        print(" ".join(out))


main()
