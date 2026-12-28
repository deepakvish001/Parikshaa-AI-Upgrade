import sys
import numpy as np


def shadow_of_run(run, decay):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, laps, decay = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        log = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        for row in shadow_of_run(np.tile(log, (laps, 1)), decay):
            print(" ".join("%.8f" % v for v in row.tolist()))


main()
