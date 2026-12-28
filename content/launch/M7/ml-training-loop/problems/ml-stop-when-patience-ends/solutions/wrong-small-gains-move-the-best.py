import sys
import numpy as np


def train_until_tired(weights, one_epoch, epochs, patience, least):
    best_epoch, best_loss, best = 0, np.inf, weights.copy()
    tired = 0
    for epoch in range(1, epochs + 1):
        loss = one_epoch()
        if loss < best_loss - least:
            best_epoch, best_loss, best = epoch, loss, weights.copy()
            tired = 0
        else:
            best_loss = min(best_loss, loss) if loss == loss else best_loss
            tired += 1
            if tired == patience:
                break
    weights[:] = best
    return best_epoch, best_loss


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
