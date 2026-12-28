import sys
import numpy as np


def day_with_dark_sheds(X, y, lr, G, S, events):
    n, d = X.shape
    joins, leaves = {}, {}
    for step, shed, kind in events.tolist():
        (joins if kind else leaves).setdefault(step, []).append(shed)
    here = np.zeros(S, dtype=bool)
    used = np.zeros(S, dtype=np.int64)
    w = np.zeros(d)
    back = np.zeros(0, dtype=np.int64)
    at = step = 0
    while at < n or len(back):
        step += 1
        here[joins.get(step, [])] = True
        gone = leaves.get(step, [])
        here[gone] = False
        present = np.flatnonzero(here)
        if len(present):
            fresh = min(n, at + max(0, G - len(back)))
            hand = np.concatenate((back[:G], np.arange(at, fresh)))
            back, at = back[G:], fresh
            shed = present[np.arange(len(hand)) % len(present)]
            here[gone] = False
            arrived = here[shed]
            back = np.concatenate((hand[~arrived], back))
            rows = hand[arrived]
            A = X[rows]
            w = w - lr / G * (A.T @ (A @ w - y[rows]))
            used += np.bincount(shed[arrived], minlength=S)
    return step, w, used


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, G, S, E = [int(x) for x in data[at:at + 5]]
        lr = float(data[at + 5])
        at += 6
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        events = np.array(data[at:at + 3 * E], dtype=np.int64).reshape(E, 3)
        at += 3 * E
        step, w, used = day_with_dark_sheds(table[:, :d].copy(), table[:, d].copy(), lr, G, S, events)
        print(int(step))
        print(" ".join("%.6f" % x for x in w))
        print(" ".join(str(int(x)) for x in used))


main()
