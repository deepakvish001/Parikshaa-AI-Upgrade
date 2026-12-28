import sys
import numpy as np


def draw_slips(n, k, put_back, seed):
    if not put_back and k > n:
        return np.array([], dtype=np.int64), 0
    picks = np.random.default_rng(seed).choice(n, size=k, replace=put_back)
    return picks, len(np.unique(picks))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, back, seed = (int(x) for x in data[at:at + 4])
        at += 4
        picks, different = draw_slips(n, k, back == 1, seed)
        print(" ".join(str(int(x)) for x in [len(picks), different, *picks]))


main()
