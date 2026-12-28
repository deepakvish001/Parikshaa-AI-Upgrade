import sys
import numpy as np


def fix_dates(day, month, year, pivot):
    size = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    before = [0] * 13
    for m in range(1, 13):
        before[m] = before[m - 1] + size[m - 1]
    days, swapped = [], []
    for d, m, y in zip(day.tolist(), month.tolist(), year.tolist()):
        if 0 <= y <= 99:
            y += 2000 if y <= pivot else 1900
        answer, turned = -1, False
        if 1900 <= y <= 2099:
            leap = y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
            for a, b, t in ((d, m, False), (m, d, True)):
                if 1 <= b <= 12 and 1 <= a <= size[b] + (leap and b == 2):
                    past = y - 1
                    answer = 365 * (y - 1900) + past // 4 - past // 100 + past // 400 - 460
                    answer += before[b] + (leap and b > 2) + a - 1
                    turned = t
                    break
        days.append(answer)
        swapped.append(turned)
    return np.array(days), np.array(swapped)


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
