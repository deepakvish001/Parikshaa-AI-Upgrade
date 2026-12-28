import sys
import numpy as np


def log_total_chance(logs):
    top = np.full(len(logs), logs.max())
    shift = np.where(np.isfinite(top), top, 0.0)
    with np.errstate(divide="ignore"):
        return shift + np.log(np.exp(logs - shift[:, None]).sum(axis=1))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        logs = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print(" ".join("%.9f" % v for v in log_total_chance(logs)))


main()
