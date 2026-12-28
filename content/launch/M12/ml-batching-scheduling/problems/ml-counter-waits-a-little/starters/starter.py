import sys
import numpy as np


def finish_times(arrival, b, w, a, c):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, b, w, a, c = (int(x) for x in data[at:at + 5])
        at += 5
        arrival = data[at:at + n].copy()
        at += n
        print(" ".join(map(str, finish_times(arrival, b, w, a, c).tolist())))


main()
