import sys
import numpy as np


def shadow_of_run(run, decay):
    t = np.arange(1, len(run) + 1)
    d = np.minimum(decay, (1.0 + t) / (10.0 + t))
    later = np.ones(len(run))
    later[:-1] = np.cumprod(d[:0:-1])[::-1]
    share = (1.0 - d) * later
    shadow = share @ run + (1.0 - share.sum()) * run[0]
    return shadow, shadow / share.sum()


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
