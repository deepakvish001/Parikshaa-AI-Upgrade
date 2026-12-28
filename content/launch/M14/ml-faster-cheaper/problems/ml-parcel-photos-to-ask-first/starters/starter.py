import sys
import numpy as np


def photos_to_ask(chances, places, b, d):
    return np.arange(b), 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, c, k, b, d = (int(v) for v in data[at:at + 5])
        at += 5
        table = data[at:at + n * (c + k)].reshape(n, c + k)
        at += n * (c + k)
        taken, first_walk = photos_to_ask(table[:, :c], table[:, c:], b, d)
        print(int(first_walk), *[int(i) for i in taken])


main()
