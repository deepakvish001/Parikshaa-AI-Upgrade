import sys
import numpy as np


def hidden_strength(wins, a):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, a = int(data[at]), float(data[at + 1])
        at += 2
        wins = np.array(data[at:at + k * k], dtype=np.float64).reshape(k, k)
        at += k * k
        s, doubt = hidden_strength(wins, a)
        print(" ".join("%.6f" % x for x in s))
        print(" ".join("%.6f" % x for x in doubt))


main()
