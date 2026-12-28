import sys
import numpy as np


def stamp_words(words, stamps, limit):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        v, m, limit = np.array(data[at:at + 3], dtype=np.int64).tolist()
        at += 3
        stamps, words = data[at:at + v], data[at + v:at + v + m]
        at += v + m
        for ids in stamp_words(words, stamps, limit):
            print(*([len(ids)] + list(ids)))


main()
