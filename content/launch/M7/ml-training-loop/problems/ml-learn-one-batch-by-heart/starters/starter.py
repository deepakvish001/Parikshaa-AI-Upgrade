import sys
import numpy as np


def learn_by_heart(x, y, rate, bar, most):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        rate, bar, most = float(data[at + 2]), float(data[at + 3]), int(data[at + 4])
        at += 5
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        word, steps, loss = learn_by_heart(rows[:, :d].copy(), rows[:, d].copy(), rate, bar, most)
        print("%s %d %.6f" % (word, steps, loss))


main()
