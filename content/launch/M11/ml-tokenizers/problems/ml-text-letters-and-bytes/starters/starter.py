import sys
import numpy as np


def letter_bytes(codes):
    return np.zeros(len(codes), dtype=np.int64), np.zeros(0, dtype=np.int64)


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
