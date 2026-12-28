import sys
import numpy as np


def percent_errors(truth, guess):
    pass


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        s, d = int(data[at]), int(data[at + 1])
        at += 2
        truth = data[at:at + s * d].reshape(s, d)
        at += s * d
        guess = data[at:at + s * d].reshape(s, d)
        at += s * d
        for row in zip(*percent_errors(truth, guess)):
            out.append("%.6f %d %.6f" % row)
    print("\n".join(out))


main()
