import sys
import numpy as np


def fix_dates(day, month, year, pivot):
    full = np.where(year <= pivot, year + 2000, year + 1900)
    y = np.where((year >= 0) & (year <= 99), full, year)
    good_year = (y >= 1900) & (y <= 2099)
    leap = (y % 4 == 0) & ((y % 100 != 0) | (y % 400 == 0))
    size = np.array([0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31, 0])
    before = np.concatenate(([0], np.cumsum(size[:-1])))

    def real(d, m):
        longest = size[np.clip(m, 0, 13)] + (leap & (m == 2))
        return good_year & (d >= 1) & (d <= 31) & (longest > 0)

    as_typed = real(day, month)
    swapped = ~as_typed & real(month, day)
    d = np.where(swapped, month, day)
    m = np.where(swapped, day, month)
    past = y - 1
    leaps = past // 4 - past // 100 + past // 400 - 460
    days = 365 * (y - 1900) + leaps + before[np.clip(m, 0, 13)] + (leap & (m > 2)) + d - 1
    return np.where(as_typed | swapped, days, -1), swapped


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, copies, pivot = (int(x) for x in data[at:at + 3])
        at += 3
        rows = data[at:at + 3 * n].reshape(n, 3)
        at += 3 * n
        day, month, year = (np.tile(rows[:, j], copies) for j in range(3))
        days, swapped = fix_dates(day, month, year, pivot)
        days, swapped = np.asarray(days), np.asarray(swapped)
        print(" ".join(map(str, days[:n].tolist())))
        print(int(swapped.sum()), int((days == -1).sum()), int(days.sum()))


main()
