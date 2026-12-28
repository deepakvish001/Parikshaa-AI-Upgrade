import sys
import numpy as np


def cut_to_one(prints):
    lengths = np.sqrt((prints ** 2).sum(axis=1, keepdims=True))
    lengths[lengths == 0] = 1.0
    prints /= lengths
    return prints


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        prints = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        kept = prints.copy()
        for row in cut_to_one(prints):
            out.append(" ".join("%.6f" % x for x in row))
        if not np.array_equal(prints, kept):
            out.append("the inputs were changed")
    print("\n".join(out))


main()
