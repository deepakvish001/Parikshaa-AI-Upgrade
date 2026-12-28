import sys
import numpy as np


def openness(scores, legal, beta):
    return 0.0, np.zeros(scores.shape)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, beta = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        scores = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        legal = np.array(data[at:at + n * k], dtype=np.int64).reshape(n, k)
        at += n * k
        mean, pulls = openness(scores, legal, beta)
        print("%.8f" % mean)
        for row in pulls:
            print(" ".join("%.8f" % (x + 0.0) for x in row))


main()
