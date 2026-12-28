import sys
import numpy as np


def energy_table(start, change, cap):
    shown = []
    now = start.copy()
    for day in range(len(change)):
        now += change[day]
        np.clip(now, 0, cap, out=now)
        shown.append(now)
    return np.array(shown)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        days, n, cap = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        start = np.array(data[at:at + n], dtype=np.float64)
        at += n
        change = np.array(data[at:at + days * n], dtype=np.float64).reshape(days, n)
        at += days * n
        start_before, change_before = start.copy(), change.copy()
        shown = energy_table(start, change, cap)
        if not (np.array_equal(start, start_before) and np.array_equal(change, change_before)):
            print("inputs changed")
        for row in shown:
            print(" ".join("%.1f" % (v + 0.0) for v in row))


main()
