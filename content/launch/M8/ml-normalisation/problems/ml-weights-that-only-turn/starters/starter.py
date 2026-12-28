import sys
import numpy as np


def turning_life(lengths, sizes, lr, decay, steps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, lr, decay, steps = int(data[at]), float(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        lengths = np.array(data[at:at + m], dtype=np.float64)
        at += m
        sizes = np.array(data[at:at + m], dtype=np.float64)
        at += m
        length, rate, settled, turn = turning_life(lengths, sizes, lr, decay, steps)
        out.append("%.9f" % turn)
        for row in zip(length, rate, settled):
            out.append("%.9f %.9f %.9f" % row)
    print("\n".join(out))


main()
