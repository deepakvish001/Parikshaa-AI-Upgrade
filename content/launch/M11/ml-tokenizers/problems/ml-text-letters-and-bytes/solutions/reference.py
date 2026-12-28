import sys
import numpy as np


def letter_bytes(codes):
    sizes = 1 + (codes >= 128) + (codes >= 2048) + (codes >= 65536)
    lead = np.array([0, 0, 192, 224, 240])[sizes]
    place = np.arange(4)
    behind = sizes[:, None] - 1 - place
    shifted = codes[:, None] >> (6 * np.maximum(behind, 0))
    table = 128 + (shifted & 63)
    table[:, 0] = lead + shifted[:, 0]
    return sizes, table[behind >= 0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        codes = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        at += 1 + n
        sizes, ids = letter_bytes(codes)
        print(n, len(ids))
        print(*[int(x) for x in sizes])
        print(*[int(x) for x in ids])


main()
