import sys
import numpy as np


def fit_leftovers(x, y, rate, M, ask):
    n = len(x)
    order = np.argsort(x, kind="stable")
    xs, ys = x[order], y[order]
    guess = np.full(n, y.mean())
    out = np.full(len(ask), y.mean())
    place = np.flatnonzero(xs[1:] != xs[:-1])
    if len(place) == 0:
        return out
    left_n = place + 1.0
    right_n = n - left_n
    cuts = (xs[place] + xs[place + 1]) / 2
    for _ in range(M):
        r = ys - ys.mean()
        run = np.cumsum(r)
        low, high = run[place], run[-1] - run[place]
        square = (r @ r - low * low / left_n - high * high / right_n) / n
        k = int(np.argmax(square - square.min() < 1e-9))
        a, b = low[k] / left_n[k], high[k] / right_n[k]
        guess[:place[k] + 1] += rate * a
        guess[place[k] + 1:] += rate * b
        out += rate * np.where(ask <= cuts[k], a, b)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, rounds, rate = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        x = np.array(data[at:at + n], dtype=np.int64)
        at += n
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        ask = np.array(data[at:at + q], dtype=np.int64)
        at += q
        out = fit_leftovers(x, y, rate, rounds, ask)
        print(" ".join("%.9f" % v for v in out))


main()
