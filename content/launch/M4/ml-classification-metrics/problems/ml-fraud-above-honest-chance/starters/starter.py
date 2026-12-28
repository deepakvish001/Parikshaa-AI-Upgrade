import sys
import numpy as np


def rank_quality(scores, fraud):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fraud = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f %.6f" % rank_quality(scores, fraud))


main()
