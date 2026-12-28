import sys
import numpy as np


def fourth_words(E, questions):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, d, m = [int(x) for x in data[at:at + 3]]
        at += 3
        E = np.array(data[at:at + V * d], dtype=np.float64).reshape(V, d)
        at += V * d
        questions = np.array(data[at:at + 3 * m], dtype=np.int64).reshape(m, 3)
        at += 3 * m
        ids, scores = fourth_words(E, questions)
        for i, s in zip(ids, scores):
            print("%d %.6f" % (i, s))


main()
