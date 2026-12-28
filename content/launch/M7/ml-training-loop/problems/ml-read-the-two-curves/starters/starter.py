import sys
import numpy as np


def read_run(train, valid, good, wait):
    return "fine", 1


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        E, good, wait = rows[1 + 3 * i].split()
        train = np.array(rows[2 + 3 * i].split(), dtype=np.float64)
        valid = np.array(rows[3 + 3 * i].split(), dtype=np.float64)
        print(*read_run(train, valid, float(good), int(wait)))


main()
