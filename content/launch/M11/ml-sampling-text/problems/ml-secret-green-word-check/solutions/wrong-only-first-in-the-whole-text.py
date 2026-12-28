import sys
import numpy as np


def green_check(words, w, a, b, c, m, g):
    x, y = words[:-1], words[1:]
    n = len(x)
    here = np.arange(n)
    green = (a * x + b * y + c) % m < g
    code = x * (1 << 30) + y
    order = np.argsort(code, kind="stable")
    same = code[order][1:] == code[order][:-1]
    before = np.full(n, -1)
    before[order[1:][same]] = order[:-1][same]

    def score(T, G):
        return (G * m - g * T) / np.sqrt(np.asarray(T, dtype=np.float64) * g * (m - g))

    starts = n - w + 1
    lo = np.maximum(np.maximum(before + 1, here - w + 1), 0)
    hi = np.minimum(here, starts - 1)

    def spread(use):
        change = np.bincount(lo[use], minlength=starts + 1) - np.bincount(hi[use] + 1, minlength=starts + 1)
        return np.cumsum(change)[:starts]

    lo = np.maximum(here - w + 1, 0)
    use = before < 0
    z = score(spread(use), spread(use & green))
    start = int(np.argmax(z > z.max() - 1e-9))
    first = before < 0
    T, G = int(first.sum()), int((first & green).sum())
    return T, G, float(score(T, G)), start, float(z[start])


def main():
    data = sys.stdin.buffer.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, w, a, b, c, m, g = [int(v) for v in data[at:at + 7]]
        at += 7
        words = np.array([int(v) for v in data[at:at + n]], dtype=np.int64)
        at += n
        T, G, z, start, high = green_check(words, w, a, b, c, m, g)
        print("%d %d %.6f %d %.6f" % (T, G, z, start, high))


main()
