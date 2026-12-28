import sys
import numpy as np


def read_run(train, valid, good, wait):
    E = len(train)
    blown = ~(np.isfinite(train) & np.isfinite(valid))
    blown[1:] |= train[1:] > 2 * np.minimum.accumulate(train)[:-1]
    if blown.any():
        return "blown", int(np.argmax(blown)) + 1
    breaks = np.flatnonzero(~(valid < 0.8 * train))
    start = int(breaks[-1]) + 1 if len(breaks) else 0
    if E - start >= wait:
        return "leak", start + 1
    b = int(np.argmin(valid))
    if E - (b + 1) >= wait and valid[-1] > 1.1 * valid[b] and train[-1] < train[b]:
        return "overfit", b + 2
    if train.min() > good:
        lowest_later = np.append(np.minimum.accumulate(train[::-1])[::-1][1:], np.inf)
        s = int(np.argmax(~(lowest_later < 0.99 * train)))
        return ("stuck", s + 1) if E - (s + 1) >= wait else ("short", E)
    return "fine", b + 1


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        E, good, wait = rows[1 + 3 * i].split()
        train = np.array(rows[2 + 3 * i].split(), dtype=np.float64)
        valid = np.array(rows[3 + 3 * i].split(), dtype=np.float64)
        print(*read_run(train, valid, float(good), int(wait)))


main()
