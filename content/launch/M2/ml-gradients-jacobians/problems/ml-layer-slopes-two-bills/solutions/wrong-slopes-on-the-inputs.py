import sys
import numpy as np


def chain_and_bills(weights, slopes):
    parts = [W * np.resize(s, W.shape[1]) for W, s in zip(weights, slopes)]
    last, first = parts[-1].shape[0], parts[0].shape[1]
    from_out = sum(last * P.size for P in parts[:-1])
    from_in = sum(P.size * first for P in parts[1:])
    if from_out <= from_in:
        J = parts[-1]
        for P in reversed(parts[:-1]):
            J = J @ P
    else:
        J = parts[0]
        for P in parts[1:]:
            J = P @ J
    return J, from_out, from_in


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L = int(data[at])
        at += 1
        weights, slopes = [], []
        for _ in range(L):
            rows, cols = int(data[at]), int(data[at + 1])
            at += 2
            numbers = np.array(data[at:at + rows + rows * cols], dtype=np.float64)
            at += rows + rows * cols
            slopes.append(numbers[:rows])
            weights.append(numbers[rows:].reshape(rows, cols))
        J, from_out, from_in = chain_and_bills(weights, slopes)
        print("%d %d" % (from_out, from_in))
        for row in J.tolist():
            print(" ".join("%.6f" % v for v in row))


main()
