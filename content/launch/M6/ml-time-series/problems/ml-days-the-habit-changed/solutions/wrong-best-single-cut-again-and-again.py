import sys
import numpy as np


def habit_starts(pages, price, stay):
    n = len(pages)
    x = pages.astype(np.float64)
    one = np.concatenate(([0.0], np.cumsum(x)))
    two = np.concatenate(([0.0], np.cumsum(x * x)))
    days = np.arange(n + 1)
    best = np.full(n + 1, np.inf)
    best[0] = -price
    came = np.zeros(n + 1, dtype=np.int64)
    def c(s, e):
        return two[e] - two[s] - (one[e] - one[s]) ** 2 / (e - s)
    starts, total, todo = [0], c(0, n), [(0, n)]
    while todo:
        a, b = todo.pop()
        if b - a < 2 * stay:
            continue
        d = np.arange(a + stay, b - stay + 1)
        both = c(a, d) + c(d, b) + price
        i = int(np.argmin(both))
        if both[i] < c(a, b) - 1e-6:
            total += both[i] - c(a, b)
            starts.append(int(d[i]))
            todo += [(a, int(d[i])), (int(d[i]), b)]
    return sorted(starts), total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, price, stay = [int(v) for v in data[at:at + 3]]
        at += 3
        pages = np.array(data[at:at + n], dtype=np.int64)
        at += n
        starts, total = habit_starts(pages, price, stay)
        print(" ".join(str(int(s)) for s in starts))
        print("%.7f" % total)


main()
