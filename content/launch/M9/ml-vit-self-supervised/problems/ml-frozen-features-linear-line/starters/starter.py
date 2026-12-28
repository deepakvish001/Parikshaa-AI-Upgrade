import sys
import numpy as np


def probe(train, labels, unseen, classes):
    return np.zeros(len(unseen), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, D, K = [int(x) for x in data[at:at + 4]]
        at += 4
        train = np.array(data[at:at + n * D], dtype=np.float64).reshape(n, D)
        at += n * D
        labels = np.array(data[at:at + n], dtype=np.int64)
        at += n
        unseen = np.array(data[at:at + m * D], dtype=np.float64).reshape(m, D)
        at += m * D
        print(" ".join(str(int(c)) for c in probe(train, labels, unseen, K)))


main()
