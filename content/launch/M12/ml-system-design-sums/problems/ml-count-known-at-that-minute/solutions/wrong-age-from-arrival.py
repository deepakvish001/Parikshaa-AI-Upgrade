import sys
import numpy as np


def known_then(driver, measured, delay, value, ask_driver, ask_time, alive, fallback):
    n = len(driver)
    usable = measured + delay
    by_age = np.lexsort((np.arange(n), usable, measured))
    rank = np.empty(n, dtype=np.int64)
    rank[by_age] = np.arange(n)
    wide = 1 << 32
    key = driver * wide + usable
    order = np.argsort(key, kind="stable")
    best = np.maximum.accumulate(driver[order] * n + rank[order])
    place = np.searchsorted(key[order], ask_driver * wide + ask_time, side="right") - 1
    held = best[np.maximum(place, 0)]
    pick = by_age[held % n]
    age = ask_time - measured[pick]
    good = (place >= 0) & (driver[pick] == ask_driver) & (ask_time - usable[pick] <= alive)
    return np.where(good, value[pick], fallback), np.where(good, age, -1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, alive, fallback = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        rows = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        asks = np.array(data[at:at + 2 * m], dtype=np.int64).reshape(m, 2)
        at += 2 * m
        whole = rows[:, :3].astype(np.int64)
        values, ages = known_then(whole[:, 0], whole[:, 1], whole[:, 2], rows[:, 3], asks[:, 0], asks[:, 1], alive, fallback)
        print(" ".join("%.2f" % v for v in values))
        print(" ".join("%d" % v for v in ages))


main()
