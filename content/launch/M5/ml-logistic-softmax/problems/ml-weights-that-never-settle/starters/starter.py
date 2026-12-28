import sys
import numpy as np


def lowest_loss(U):
    """The least of the sum of log(1 + exp(-U @ w)), for rows that do have a best w. U has one or two columns."""
    w = np.zeros(U.shape[1])
    now = len(U) * np.log(2)
    for _ in range(200):
        z = U @ w
        q = np.exp(-np.logaddexp(0, z))
        pull = -(q @ U)
        bend = (U.T * (q * (1 - q))) @ U
        step = np.linalg.solve(bend, pull)
        gain = step @ pull
        if gain < 1e-13:
            break
        while gain > 1e-13:
            new = np.logaddexp(0, -(U @ (w - step))).sum()
            if new <= now - gain / 4:
                w, now = w - step, new
                break
            step, gain = step / 2, gain / 2
        else:
            break
    return now


def settle(D, won):
    # lowest_loss(U) above is ready to use
    return "never", 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        table = np.array(data[at + 1:at + 1 + 3 * n], dtype=np.int64).reshape(n, 3)
        at += 1 + 3 * n
        word, low = settle(table[:, :2], table[:, 2])
        print("%s %.9f" % (word, low))


main()
