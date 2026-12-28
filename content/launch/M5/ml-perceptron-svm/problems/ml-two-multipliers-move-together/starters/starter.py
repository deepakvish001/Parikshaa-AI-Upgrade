import sys
import numpy as np


def run_pairs(K, y, C, alpha, b, pairs):
    # TODO: return the last multipliers, the last b and the number of moves
    return alpha.copy(), b, 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        C, b = float(data[at + 2]), float(data[at + 3])
        at += 4
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        alpha = np.array(data[at:at + n], dtype=np.float64)
        at += n
        K = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        pairs = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        a, b, moves = run_pairs(K, y, C, alpha, b, pairs)
        print("%d %.9f" % (moves, b + 0.0))
        print(" ".join("%.9f" % (v + 0.0) for v in a))


main()
