import sys
import numpy as np


def store_size(m, batch, tokens, limit):
    return 0, 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    names = ["layers", "full", "window", "heads", "size", "groups", "latent", "bits"]
    at = 1
    for _ in range(data[0]):
        m = dict(zip(names, data[at:at + 8]))
        batch, tokens, limit = data[at + 8:at + 11]
        at += 11
        size, most = store_size(m, batch, tokens, limit)
        print(int(size), int(most))


main()
