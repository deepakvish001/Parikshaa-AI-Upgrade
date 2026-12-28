import sys
import numpy as np


def count_work(P, G):
    return np.zeros((len(P), 4), dtype=np.int64)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pairs = data[1:].reshape(-1, 2)
    table = count_work(pairs[:, 0].copy(), pairs[:, 1].copy())
    print("\n".join(" ".join(str(int(v)) for v in row) for row in table))


main()
