import sys
import numpy as np


def choose_tags(p, beta):
    return 0.0, np.zeros(len(p), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, beta = int(data[at]), float(data[at + 1])
        p = np.array(data[at + 2:at + 2 + n], dtype=np.float64)
        at += 2 + n
        value, sent = choose_tags(p, beta)
        print("%.9f" % value)
        print(" ".join(str(int(v)) for v in sent))


main()
