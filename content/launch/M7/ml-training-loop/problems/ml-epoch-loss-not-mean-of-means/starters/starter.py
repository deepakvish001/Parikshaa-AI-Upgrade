import sys
import numpy as np


def epoch_book(n, size, keep_last, epochs, losses, step):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, size, keep, epochs, step = (int(v) for v in data[at:at + 5])
        at += 5
        many = epochs * ((n + size - 1) // size if keep else n // size)
        losses = np.array(data[at:at + many], dtype=np.float64)
        at += many
        steps, means, place = epoch_book(n, size, keep == 1, epochs, losses, step)
        print(steps, place[0], place[1])
        print(" ".join("%.6f" % v for v in means))


main()
