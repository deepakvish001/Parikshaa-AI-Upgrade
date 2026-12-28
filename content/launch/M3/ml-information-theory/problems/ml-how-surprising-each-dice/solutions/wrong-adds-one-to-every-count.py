import sys
import numpy as np


def face_surprise(counts):
    counts = counts + 1
    total = counts.sum()
    seen = counts > 0
    surprise = np.full(len(counts), -1.0)
    surprise[seen] = np.log2(total / counts[seen])
    average = np.sum(counts[seen] / total * surprise[seen])
    return surprise, average


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        counts = np.array(data[at + 1:at + 1 + k], dtype=np.int64)
        at += 1 + k
        surprise, average = face_surprise(counts)
        print(" ".join("%.6f" % x for x in surprise))
        print("%.6f" % average)


main()
