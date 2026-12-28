import sys
import numpy as np


def guess_stars(ratings, critic, film, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        critics, films, q, k = (int(x) for x in data[at:at + 4])
        at += 4
        ratings = np.array(data[at:at + critics * films], dtype=np.int64).reshape(critics, films)
        at += critics * films
        asked = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        guesses = guess_stars(ratings, asked[:, 0], asked[:, 1], k)
        print(" ".join("%.8f" % g for g in guesses))


main()
