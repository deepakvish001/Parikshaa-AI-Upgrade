import sys
import numpy as np


def lowest_loss(boards, mover, visits, winner):
    return 0, 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        M, n = int(data[at]), int(data[at + 1])
        at += 2
        wide = 2 + n * n + n * n + 1
        block = data[at:at + M * wide].reshape(M, wide)
        at += M * wide
        boards = block[:, 2:2 + n * n].reshape(M, n, n)
        found, value_part, policy_part = lowest_loss(boards, block[:, 0], block[:, 2 + n * n:], block[:, 1])
        print("%d %.6f %.6f" % (found, value_part, policy_part))


main()
