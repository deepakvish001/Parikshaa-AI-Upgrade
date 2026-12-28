import sys
import numpy as np


def cut_with_gaps(km, engine, least):
    return None


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, least = int(data[at]), int(data[at + 1])
        at += 2
        km = np.array(data[at:at + n], dtype=np.float64)
        at += n
        engine = np.array(data[at:at + n], dtype=np.int64)
        at += n
        got = cut_with_gaps(km, engine, least)
        print("none" if got is None else "%.6f %s %.6f" % got)


main()
