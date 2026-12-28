import sys
import numpy as np


def start_weights(raw, rule, form):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        rule, form, n_out, n_in = data[at], data[at + 1], int(data[at + 2]), int(data[at + 3])
        at += 4
        raw = np.array(data[at:at + n_out * n_in], dtype=np.float64).reshape(n_out, n_in)
        at += n_out * n_in
        for row in start_weights(raw, rule, form):
            print(" ".join("%.6f" % w for w in row))


main()
