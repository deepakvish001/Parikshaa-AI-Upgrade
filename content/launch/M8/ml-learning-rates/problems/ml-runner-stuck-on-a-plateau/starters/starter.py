import sys
import numpy as np


def easier_pace(losses, rate, factor, patience, gain, rest, smallest):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rate, factor = int(data[at]), float(data[at + 1]), float(data[at + 2])
        patience, gain = int(data[at + 3]), float(data[at + 4])
        rest, smallest = int(data[at + 5]), float(data[at + 6])
        at += 7
        losses = np.array(data[at:at + n], dtype=np.float64)
        at += n
        rates, cuts = easier_pace(losses, rate, factor, patience, gain, rest, smallest)
        print(" ".join("%.12f" % x for x in rates))
        print(" ".join(str(int(x)) for x in [len(cuts)] + list(cuts)))


main()
