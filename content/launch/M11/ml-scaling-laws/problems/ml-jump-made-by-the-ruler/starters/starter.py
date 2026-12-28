import sys
import numpy as np


def measure_the_jump(sizes, right, lengths, mark):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, mark = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        sizes = np.array(data[at:at + n], dtype=np.float64)
        at += n
        right = np.array(data[at:at + n], dtype=np.float64)
        at += n
        lengths = np.array(data[at:at + m], dtype=np.int64)
        at += m
        jump, place = measure_the_jump(sizes, right, lengths, mark)
        for a, b in zip(jump, place):
            out.append("%.9f %.9f" % (a, b))
    print("\n".join(out))


main()
