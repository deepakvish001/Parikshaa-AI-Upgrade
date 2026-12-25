import sys
import numpy as np


def pack_bags(pins, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        pins = data[at + 2:at + 2 + n]
        at += 2 + n
        bags, numbers = pack_bags(pins, k)
        print(*bags.tolist()) if len(bags) else print("-")
        print(*numbers.tolist())


main()
