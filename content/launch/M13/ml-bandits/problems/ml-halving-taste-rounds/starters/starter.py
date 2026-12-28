import sys
import numpy as np


def taste_and_serve(table, means, budget, horizon):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, c, budget, horizon = (int(x) for x in data[at:at + 4])
        at += 4
        table = np.array(data[at:at + k * c], dtype=np.int64).reshape(k, c)
        at += k * c
        means = np.array(data[at:at + k], dtype=np.float64)
        at += k
        winner, plates, regret = taste_and_serve(table, means, budget, horizon)
        print("%d %.6f" % (winner, regret))
        print(" ".join(str(int(x)) for x in plates))


main()
