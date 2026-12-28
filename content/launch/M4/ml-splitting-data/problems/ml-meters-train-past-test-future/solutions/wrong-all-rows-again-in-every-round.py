import sys
import numpy as np


def future_rounds(day, use, first, window, gap, horizon):
    # goes through all rows again in every round
    rows = list(zip(day.tolist(), use.tolist()))
    last = max(d for d, _ in rows)
    train, test, drift = [], [], []
    start = first
    while start <= last:
        end = start - gap
        a = b = old = new = 0
        for d, u in rows:
            if start <= d < start + horizon:
                b += 1
                new += u
            elif d < end and (window == 0 or d >= end - window):
                a += 1
                old += u
        train.append(a)
        test.append(b)
        drift.append(new / b - old / a if a and b else 0.0)
        start += horizon
    return np.array(train), np.array(test), np.array(drift)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, first, window, gap, horizon = (int(x) for x in data[at:at + 5])
        at += 5
        day = data[at:at + n].copy()
        use = data[at + n:at + 2 * n].copy()
        at += 2 * n
        train, test, drift = future_rounds(day, use, first, window, gap, horizon)
        print(" ".join(str(int(x)) for x in train))
        print(" ".join(str(int(x)) for x in test))
        print(" ".join("%.6f" % x for x in drift))


main()
