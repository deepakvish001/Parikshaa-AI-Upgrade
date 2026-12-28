import sys
import numpy as np


def train_until_tired(weights, one_epoch, epochs, patience, least):
    return 0, np.inf  # TODO: your code here


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, epochs, patience, least = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        weights = np.array(data[at:at + d], dtype=np.float64)
        at += d
        table = np.array(data[at:at + epochs * (d + 1)], dtype=np.float64).reshape(epochs, d + 1)
        at += epochs * (d + 1)
        calls = [0]

        def one_epoch():
            row = table[calls[0]]
            calls[0] += 1
            weights[:] += row[1:]
            return float(row[0])

        best_epoch, best_loss = train_until_tired(weights, one_epoch, epochs, patience, least)
        print(calls[0], best_epoch, "%.6f" % best_loss, " ".join("%.6f" % v for v in weights))


main()
