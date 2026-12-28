import sys
import numpy as np


def cut_tree(n, left, right, height, line, k):
    left, right = left.tolist(), right.tolist()

    def number(kept):
        top = list(range(n + kept))
        for i in range(kept - 1, -1, -1):
            top[left[i]] = top[right[i]] = top[n + i]
        seen = {}
        return np.array([seen.setdefault(g, len(seen)) for g in top[:n]])

    by_height = int(np.searchsorted(height, line, side="right"))
    by_count = min(k, n - 1)
    return number(by_height), number(by_count)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, line, k = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        end = at + 3 * (n - 1)
        left = np.array(data[at:end:3], dtype=np.int64)
        right = np.array(data[at + 1:end:3], dtype=np.int64)
        height = np.array(data[at + 2:end:3], dtype=np.float64)
        at = end
        for row in cut_tree(n, left, right, height, line, k):
            print(*np.asarray(row).tolist())


main()
