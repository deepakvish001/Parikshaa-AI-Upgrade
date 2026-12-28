import sys
import numpy as np


def learn_joins(words, weights, k):
    return np.zeros((0, 3), dtype=np.int64), 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        w, k = int(data[at]), int(data[at + 1])
        at += 2
        words, weights = [], []
        for _ in range(w):
            size = int(data[at + 1])
            weights.append(int(data[at]))
            words.append(data[at + 2:at + 2 + size].copy())
            at += 2 + size
        rows, total = learn_joins(words, np.array(weights, dtype=np.int64), k)
        print(len(rows), int(total))
        for a, b, c in rows:
            print(int(a), int(b), int(c))


main()
