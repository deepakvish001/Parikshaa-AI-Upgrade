import sys
import numpy as np


def serve(arrive, prompt, need, limit):
    return np.zeros(len(arrive), dtype=np.int64), 0, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, limit = int(data[at]), int(data[at + 1])
        at += 2
        rows = data[at:at + 3 * n].reshape(-1, 3)
        at += 3 * n
        finish, thrown, again = serve(rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy(), limit)
        print(" ".join("%d" % x for x in finish))
        print("%d %d" % (thrown, again))


main()
