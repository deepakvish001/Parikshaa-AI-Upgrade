import sys
import math

import numpy as np


def part_effects(on, score):
    return np.zeros((on.shape[1], 4)), np.zeros(on.shape[1], dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        rows = data[at + 1:at + 1 + 2 * 2 ** k]
        at += 1 + 2 * 2 ** k
        on = np.array([[int(c) for c in word] for word in rows[::2]], dtype=np.int64)
        score = np.array(rows[1::2], dtype=np.int64)
        effects, both = part_effects(on, score)
        for j in range(k):
            print("%.6f %.6f %.6f %.6f %d" % (*effects[j], both[j]))


main()
