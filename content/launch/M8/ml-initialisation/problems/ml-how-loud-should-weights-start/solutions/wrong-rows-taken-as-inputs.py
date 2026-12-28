import sys
import numpy as np


def start_weights(raw, rule, form):
    n_in, n_out = raw.shape
    if rule == "lecun":
        v = 1.0 / n_in
    elif rule == "xavier":
        v = 2.0 / (n_in + n_out)
    else:
        v = 2.0 / n_in
    if form == "normal":
        return raw * np.sqrt(v)
    return (2.0 * raw - 1.0) * np.sqrt(3.0 * v)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        rule, form, n_out, n_in = data[at], data[at + 1], int(data[at + 2]), int(data[at + 3])
        at += 4
        raw = np.array(data[at:at + n_out * n_in], dtype=np.float64).reshape(n_out, n_in)
        at += n_out * n_in
        for row in start_weights(raw, rule, form):
            print(" ".join("%.8f" % w for w in row))


main()
