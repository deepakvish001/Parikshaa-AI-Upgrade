import sys
import numpy as np


def shopper_path(start, move, see, heard):
    return -1, []


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        S, M, n = [int(x) for x in data[at:at + 3]]
        at += 3
        start = data[at:at + S].copy()
        at += S
        move = data[at:at + S * S].reshape(S, S).copy()
        at += S * S
        see = data[at:at + S * M].reshape(S, M).copy()
        at += S * M
        heard = data[at:at + n].copy()
        at += n
        cost, path = shopper_path(start, move, see, heard)
        print(*([cost] + list(path)))


main()
