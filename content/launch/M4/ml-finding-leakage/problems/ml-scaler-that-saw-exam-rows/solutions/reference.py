import sys
import numpy as np


def scaler_shift(train, test):
    def learn(rows):
        spread = rows.std(axis=0)
        same = rows.max(axis=0) == rows.min(axis=0)
        return rows.mean(axis=0), np.where(same, 1.0, spread)

    mean_a, spread_a = learn(train)
    mean_b, spread_b = learn(np.vstack((train, test)))
    asha = (test - mean_a) / spread_a
    bharat = (test - mean_b) / spread_b
    return np.abs(asha - bharat).max(axis=0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = np.array(data[at:at + (n + m) * d], dtype=np.float64).reshape(n + m, d)
        at += (n + m) * d
        shift = scaler_shift(rows[:n].copy(), rows[n:].copy())
        print(" ".join("%.6f" % x for x in shift))


main()
