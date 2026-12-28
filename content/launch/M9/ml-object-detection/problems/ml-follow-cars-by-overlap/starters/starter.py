import sys
import numpy as np


def follow_cars(photos, line, max_age, min_hits):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        f, line, max_age, min_hits = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        photos = []
        for _ in range(f):
            m = int(data[at])
            at += 1
            photos.append(np.array(data[at:at + 4 * m], dtype=np.int64).reshape(m, 4))
            at += 4 * m
        for row in follow_cars(photos, line, max_age, min_hits):
            print(" ".join(str(int(v)) for v in row) if len(row) else "-")


main()
