import sys
import numpy as np
from itertools import chain, combinations


def lean_test(first, second, left, right):
    def unit(M):
        size = np.sqrt((M * M).sum(axis=1, keepdims=True))
        return M / np.where(size == 0, 1.0, size)

    n = len(first)
    words = unit(np.vstack([first, second]))
    lean = (words @ unit(left).T).mean(axis=1) - (words @ unit(right).T).mean(axis=1)
    gap = lean[:n].sum() - lean[n:].sum()
    spread = lean.std(ddof=1) if n == 1 else np.sqrt((lean[:n].var(ddof=1) + lean[n:].var(ddof=1)) / 2)
    effect = 0.0 if spread < 1e-9 else gap / n / spread
    picks = np.fromiter(chain.from_iterable(combinations(range(2 * n), n)), dtype=np.int64).reshape(-1, n)
    gaps = 2.0 * lean[picks].sum(axis=1) - lean.sum()
    chance = (gaps > gap - 1e-9).mean()
    return gap, effect, chance


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, a, b, d = [int(x) for x in data[at:at + 4]]
        at += 4
        parts = []
        for rows in (n, n, a, b):
            parts.append(np.array(data[at:at + rows * d], dtype=np.float64).reshape(rows, d))
            at += rows * d
        gap, effect, chance = lean_test(*parts)
        print("%.6f %.6f %.6f" % (gap, effect, chance))


main()
