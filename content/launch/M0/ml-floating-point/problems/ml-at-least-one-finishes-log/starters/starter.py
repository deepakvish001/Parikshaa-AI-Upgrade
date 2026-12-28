import sys
import numpy as np


def log_any_finishes(logs):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        logs = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        at += 1 + n
        print("%.12e" % (log_any_finishes(logs) + 0.0))


main()
