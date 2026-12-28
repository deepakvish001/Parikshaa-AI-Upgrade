import sys
import numpy as np


def let_in(held, left, prompt, need, limit):
    return 0, 0, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k, q, limit = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = data[at:at + 2 * (k + q)].reshape(-1, 2)
        at += 2 * (k + q)
        got = let_in(rows[:k, 0].copy(), rows[:k, 1].copy(), rows[k:, 0].copy(), rows[k:, 1].copy(), limit)
        print("%d %d %d" % tuple(got))


main()
