import sys
import numpy as np


def grade(reply, rights, fillers):
    return 0, 0.0


def main():
    rows = sys.stdin.read().split("\n")
    t = int(rows[0])
    marks = np.zeros((t, 2))
    at = 1
    for i in range(t):
        r = int(rows[at])
        texts = [row[1:] for row in rows[at + 1:at + 3 + r]]
        at += 3 + r
        marks[i] = grade(texts[1], texts[2:], set(texts[0].split()))
        print("%d %.6f" % (marks[i, 0], marks[i, 1]))
    print("%.6f %.6f" % tuple(marks.mean(axis=0)))


main()
