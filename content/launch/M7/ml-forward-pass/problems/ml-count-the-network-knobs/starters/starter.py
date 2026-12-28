import sys
import numpy as np


def count_knobs(sizes, has_bias, bits, n):
    pass


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        count, bits, n = data[at:at + 3]
        at += 3
        sizes = data[at:at + count + 1]
        at += count + 1
        has_bias = data[at:at + count]
        at += count
        layers, total, room, work = count_knobs(sizes, has_bias, bits, n)
        print(*layers)
        print(total, room, work)


main()
