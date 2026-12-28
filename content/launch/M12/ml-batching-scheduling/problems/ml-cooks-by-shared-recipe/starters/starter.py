import sys
import numpy as np


def least_time(requests, speeds):
    return 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64).tolist()
    at = 1
    for _ in range(data[0]):
        n, s = data[at], data[at + 1]
        at += 2
        speeds = data[at:at + s]
        at += s
        requests = []
        for _ in range(n):
            size = data[at]
            requests.append(data[at + 1:at + 1 + size])
            at += 1 + size
        print("%.6f" % least_time(requests, speeds))


main()
