import sys
import numpy as np


def habit_starts(pages, price, stay):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, price, stay = [int(v) for v in data[at:at + 3]]
        at += 3
        pages = np.array(data[at:at + n], dtype=np.int64)
        at += n
        starts, total = habit_starts(pages, price, stay)
        print(" ".join(str(int(s)) for s in starts))
        print("%.7f" % total)


main()
