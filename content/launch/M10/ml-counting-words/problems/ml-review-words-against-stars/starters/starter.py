import sys
import numpy as np


def telling_words(X, happy, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        happy = np.array(data[at:at + n], dtype=np.int64)
        at += n
        X = (np.frombuffer("".join(data[at:at + n]).encode(), dtype=np.uint8) - 48).astype(np.int64).reshape(n, V)
        at += n
        for w, s, side in zip(*telling_words(X, happy, k)):
            print("%d %.6f %d" % (w, s, side))


main()
