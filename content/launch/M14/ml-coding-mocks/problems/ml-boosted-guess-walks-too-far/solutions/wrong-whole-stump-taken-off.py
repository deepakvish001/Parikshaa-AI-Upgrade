import sys
import numpy as np


def best_stump(x, r):
    """The best cut for the numbers r: column, cut, left number, right number."""
    n, d = x.shape
    order = np.argsort(x, axis=0, kind="stable")
    s = np.take_along_axis(x, order, axis=0)
    run = np.cumsum(r[order], axis=0)
    left = np.arange(1, n)[:, None]
    gain = run[:-1] ** 2 / left + (run[-1] - run[:-1]) ** 2 / (n - left)
    gain[s[1:] == s[:-1]] = -np.inf
    if n == 1 or gain.max() == -np.inf:
        return 0, np.inf, r.mean(), r.mean()
    c, i = np.argwhere(gain.T >= gain.max() - 1e-6)[0]
    return c, (s[i, c] + s[i + 1, c]) / 2, run[i, c] / (i + 1), (run[-1, c] - run[i, c]) / (n - i - 1)


def boost(x, y, x_new, rounds, rate):
    base = y.mean()
    guess = np.full(len(y), base)
    answer = np.full(len(x_new), base)
    missing = y - base
    errors = []
    for _ in range(rounds):
        c, cut, low, high = best_stump(x, missing)
        step = rate * np.where(x[:, c] <= cut, low, high)
        guess = guess + step
        errors.append(((y - guess) ** 2).mean())
        missing = missing - np.where(x[:, c] <= cut, low, high)
        answer = answer + rate * np.where(x_new[:, c] <= cut, low, high)
    return errors, answer


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(rows, cols):
        nonlocal at
        block = data[at:at + rows * cols].reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        n, d, m, rounds = (int(v) for v in data[at:at + 4])
        rate = float(data[at + 4])
        at += 5
        x, y, x_new = take(n, d), take(1, n)[0], take(m, d)
        errors, answer = boost(x, y, x_new, rounds, rate)
        print(" ".join("%.6f" % v for v in errors))
        print(" ".join("%.6f" % v for v in answer))


main()
