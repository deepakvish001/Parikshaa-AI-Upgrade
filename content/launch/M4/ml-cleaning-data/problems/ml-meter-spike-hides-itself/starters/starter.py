import sys
import numpy as np


def two_alarms(readings, limit):
    # TODO: your code here
    return np.zeros(len(readings), dtype=bool), np.zeros(len(readings), dtype=bool)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, limit = int(data[at]), float(data[at + 1])
        at += 2
        readings = np.array(data[at:at + n], dtype=np.int64)
        at += n
        for marks in two_alarms(readings, limit):
            print(" ".join(map(str, np.asarray(marks).astype(int).tolist())))


main()
