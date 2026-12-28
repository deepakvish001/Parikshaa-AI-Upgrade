import sys
import numpy as np


def split_error(guesses, scale):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, B, R, n = (int(v) for v in data[at:at + 4])
        at += 4
        guesses = np.array(data[at:at + K * B * n], dtype=np.float64).reshape(K, B, n)
        at += K * B * n
        scale = np.array(data[at:at + R * n], dtype=np.float64).reshape(R, n)
        at += R * n
        noise, table, best = split_error(guesses, scale)
        print("%.9f %d" % (noise, best))
        for row in table:
            print("%.9f %.9f %.9f" % tuple(row))


main()
