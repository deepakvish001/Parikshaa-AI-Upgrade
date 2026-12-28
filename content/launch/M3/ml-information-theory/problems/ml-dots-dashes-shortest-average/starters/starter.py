import sys
import heapq

import numpy as np


def shortest_words(counts):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        counts = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        at += 1 + n
        lengths, average, floor, rounded = shortest_words(counts)
        print(*[int(x) for x in lengths])
        print("%.9f %.9f %.9f" % (average, floor, rounded))


main()
