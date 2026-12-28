import sys
import numpy as np


def clean_by_turns(S, sweeps):
    # TODO: your code here
    return np.zeros(sweeps * len(S) * (len(S) - 1) // 2), np.zeros(len(S))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, sweeps = int(data[at]), int(data[at + 1])
        at += 2
        S = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        kept = S.copy()
        for row in clean_by_turns(S, sweeps):
            print(" ".join("%.9f" % v for v in np.round(row, 9) + 0.0))
        if not np.array_equal(S, kept):
            print("the inputs were changed")


main()
