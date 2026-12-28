import sys
import numpy as np


def read_two_signs(train, labels, photos, side, k):
    return np.zeros((len(photos), 2), dtype=np.int64)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, side, k, per, q = map(int, rows[at].split())
        at += 1
        named = np.array([row.split() for row in rows[at:at + k * per]], dtype=np.float64)
        at += k * per
        photos = np.array([row.split() for row in rows[at:at + q]], dtype=np.float64)
        at += q
        labels = named[:, 0].astype(np.int64)
        for a, b in read_two_signs(named[:, 1:], labels, photos, side, k):
            print(int(a), int(b))


main()
