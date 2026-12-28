import sys
import numpy as np


def fair_marks(marks):
    mean = marks.mean(axis=1, keepdims=True)
    spread = marks.max(axis=1, keepdims=True) - marks.min(axis=1, keepdims=True)
    safe = np.where(spread > 0, spread, 1.0)
    return (marks - mean) / safe


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        marks = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in fair_marks(marks):
            print(" ".join("%.6f" % v for v in row))


main()
