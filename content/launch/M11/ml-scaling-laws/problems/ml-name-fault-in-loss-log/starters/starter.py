import sys
import numpy as np


def name_the_fault(train, val, w, blow, gap, p, gain):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, w, blow, gap, p, gain = (int(x) for x in data[at:at + 6])
        at += 6
        train = data[at:at + n]
        val = data[at + n:at + 2 * n]
        at += 2 * n
        word, step = name_the_fault(train, val, w, blow, gap, p, gain)
        print(word, step)


main()
