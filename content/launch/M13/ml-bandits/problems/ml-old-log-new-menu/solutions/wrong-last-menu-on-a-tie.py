import sys
import numpy as np


def judge_menus(period, snack, p, stars, menus, guess):
    w = menus[:, period, snack] / p
    up = (w * stars).sum(axis=1)
    weights = w.sum(axis=1)
    a = up / len(p)
    b = np.divide(up, weights, out=np.zeros_like(up), where=weights > 0)
    expected = (menus * guess).sum(axis=2)
    fix = w * (stars - guess[period, snack])
    c = (expected[:, period] + fix).mean(axis=1)
    best = int(np.flatnonzero(c >= c.max() - 1e-9)[-1])
    return np.stack([a, b, c], axis=1), best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, periods, snacks, count = (int(v) for v in data[at:at + 4])
        at += 4
        rows = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        guess = np.array(data[at:at + periods * snacks], dtype=np.float64).reshape(periods, snacks)
        at += periods * snacks
        size = count * periods * snacks
        menus = np.array(data[at:at + size], dtype=np.float64).reshape(count, periods, snacks)
        at += size
        period = rows[:, 0].astype(np.int64) - 1
        snack = rows[:, 1].astype(np.int64) - 1
        table, best = judge_menus(period, snack, rows[:, 2], rows[:, 3], menus, guess)
        for row in table:
            print("%.6f %.6f %.6f" % (row[0], row[1], row[2]))
        print(best + 1)


main()
