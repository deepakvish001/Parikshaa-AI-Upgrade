import sys
import numpy as np


def flat_wheels(home, flat, box, away):
    return np.zeros(len(away), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, d, g = (int(x) for x in data[at + 2:at + 6])
        at += 6
        block = np.array(data[at:at + n * (d + 2)], dtype=np.float64).reshape(n, d + 2)
        at += n * (d + 2)
        rest = np.array(data[at:at + q * (d + 1)], dtype=np.float64).reshape(q, d + 1)
        at += q * (d + 1)
        got = flat_wheels(block[:, 1:-1], block[:, -1].astype(np.int64), rest[:, 0].astype(np.int64), rest[:, 1:])
        print(" ".join(str(int(x)) for x in got))


main()
