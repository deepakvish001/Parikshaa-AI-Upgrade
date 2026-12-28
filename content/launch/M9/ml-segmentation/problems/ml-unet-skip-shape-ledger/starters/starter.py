import sys
import numpy as np


def unet_ledger(H, W, C, B, D, K, P, N):
    pass


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for q in range(data[0]):
        used, rows, out, total = unet_ledger(*data[1 + 8 * q:9 + 8 * q])
        print(int(used[0]), int(used[1]))
        for row in rows:
            print(" ".join(str(int(x)) for x in row))
        print(int(out[0]), int(out[1]), int(total))


main()
