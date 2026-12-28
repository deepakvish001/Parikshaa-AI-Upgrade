import sys
import numpy as np


def find_edge(b, w):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    edge, rate = find_edge(data[1::2].copy(), data[2::2].copy())
    for e, r in zip(edge, rate):
        print("%.9f %.9f" % (e, r))


main()
