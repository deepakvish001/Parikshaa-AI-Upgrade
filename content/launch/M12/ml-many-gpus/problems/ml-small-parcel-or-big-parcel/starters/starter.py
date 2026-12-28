import sys
import numpy as np


def belt_times(k, a, B, c, sizes):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        a, B, c = (float(v) for v in data[at + 2:at + 5])
        at += 5
        sizes = np.array(data[at:at + m], dtype=np.float64)
        at += m
        knock, circle, switch = belt_times(k, a, B, c, sizes)
        out += ["%.6f %.6f" % pair for pair in zip(knock, circle)]
        out.append("%.6f" % switch)
    print("\n".join(out))


main()
