import sys
import math

import numpy as np


def hear(logp, pair, gamma, beam):
    return [], 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K, beam = (int(x) for x in data[at:at + 3])
        gamma = float(data[at + 3])
        at += 4
        nums = np.array(data[at:at + (K + T) * K], dtype=np.float64).reshape(K + T, K)
        at += (K + T) * K
        text, total = hear(nums[K:].copy(), nums[:K].copy(), gamma, beam)
        print(" ".join(["%.6f" % total, str(len(text))] + [str(int(s)) for s in text]))


main()
