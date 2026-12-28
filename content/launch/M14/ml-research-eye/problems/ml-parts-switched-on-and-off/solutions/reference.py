import sys
import math

import numpy as np


def part_effects(on, score):
    k = on.shape[1]
    place = 1 << np.arange(k)
    table = np.empty(2 ** k)
    table[on @ place] = score
    code = np.arange(2 ** k)
    ones = ((code[:, None] >> np.arange(k)) & 1).sum(axis=1)
    weight = np.array([1.0 / (k * math.comb(k - 1, s)) for s in range(k)])
    effects = np.zeros((k, 4))
    both = np.zeros(k, dtype=int)
    for j in range(k):
        off = code[(code >> j) & 1 == 0]
        gain = table[off + (1 << j)] - table[off]
        effects[j] = gain[0], gain[-1], gain.mean(), (gain * weight[ones[off]]).sum()
        both[j] = gain.max() > 0 and gain.min() < 0
    return effects, both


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
