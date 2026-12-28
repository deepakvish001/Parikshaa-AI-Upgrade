import sys
import numpy as np


def whisper(widths, var, kinds):
    return 0.0, 0.0, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L = int(data[at])
        widths = np.array(data[at + 1:at + L + 2], dtype=np.float64)
        var = np.array(data[at + L + 2:at + 2 * L + 2], dtype=np.float64)
        kinds = data[at + 2 * L + 2]
        at += 2 * L + 3
        print(" ".join("%.6f" % (x + 0.0) for x in whisper(widths, var, kinds)))


main()
