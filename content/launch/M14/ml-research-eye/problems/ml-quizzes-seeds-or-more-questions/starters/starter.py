import sys
import numpy as np


def parts(y):
    return np.zeros(5)


def best_split(y, quiz, seed, question, answer, budget):
    # use parts(y) here
    return 0.0, 1, 1, 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        D, S, I = [int(x) for x in data[at:at + 3]]
        prices = [int(x) for x in data[at + 3:at + 8]]
        at += 8
        y = np.array(data[at:at + D * S * I], dtype=np.float64).reshape(D, S, I)
        at += D * S * I
        print(" ".join("%.12f" % x for x in parts(y.copy())))
        print("%.12f %d %d %d" % best_split(y, *prices))


main()
