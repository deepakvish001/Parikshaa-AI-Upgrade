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
    U = np.where(won[:, None] == 1, D, -D)
    U = U[np.any(U != 0, axis=1)]
    flat = (len(D) - len(U)) * np.log(2)
    if len(U) == 0:
        return "many", flat
    U = U[np.argsort(np.arctan2(U[:, 1], U[:, 0]), kind="stable")]
    V = np.roll(U, -1, axis=0)
    cross = U[:, 0] * V[:, 1] - U[:, 1] * V[:, 0]
    dot = (U * V).sum(axis=1)
    cross = np.where(np.abs(cross) < 1e-5 * np.hypot(U[:, 0], U[:, 1]) * np.hypot(V[:, 0], V[:, 1]), 0, cross)
    if np.any(cross < 0) or np.all((cross == 0) & (dot > 0)):
        return "never", flat
    half = np.flatnonzero((cross == 0) & (dot < 0))
    if len(half) == 0:
        return "one", flat + lowest_loss(U.astype(float))
    u = U[half[0]]
    on = U[U[:, 0] * u[1] == U[:, 1] * u[0]]
    along = (on @ u) / np.gcd(u[0], u[1])
    low = lowest_loss(along[:, None] / np.abs(along).max())
    return ("many" if len(half) == 2 else "never"), flat + low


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
