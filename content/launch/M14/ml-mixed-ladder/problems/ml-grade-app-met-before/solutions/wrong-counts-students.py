import sys
import numpy as np


def honest_check(built_ids, sheet_ids, truth, guess):
    met = np.isin(sheet_ids, built_ids)
    right = truth == guess
    fresh = right[~met]
    honest = fresh.mean() if len(fresh) else -1.0
    return np.isin(np.unique(sheet_ids), built_ids).mean(), right.mean(), honest


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        at += 2
        built = data[at:at + k]
        at += k
        ids, truth, guess = data[at:at + 3 * n].reshape(3, n)
        at += 3 * n
        a, b, c = honest_check(built, ids, truth, guess)
        print("%.6f %.6f %.6f" % (a, b, c))


main()
