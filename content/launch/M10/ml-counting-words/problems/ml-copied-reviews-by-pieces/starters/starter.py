import sys
import numpy as np


def piece_number(piece, p):
    x = 0
    for ch in piece:
        x = (x * 131 + ord(ch)) % p
    return x


def copied_pairs(texts, k, a, b, p, need):
    return []


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, k, m, p, need = map(int, rows[at].split())
        a = np.array(rows[at + 1].split(), dtype=np.int64)
        b = np.array(rows[at + 2].split(), dtype=np.int64)
        texts = rows[at + 3:at + 3 + n]
        at += 3 + n
        out = copied_pairs(texts, k, a, b, p, need)
        print(len(out))
        for i, j, estimate, true in out:
            print("%d %d %.6f %.6f" % (i, j, estimate, true))


main()
