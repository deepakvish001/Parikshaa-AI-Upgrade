import sys
import numpy as np


def judge_report(round1, round2):
    new_steady = ((round1 == 1) & (round2 == 2)).sum(axis=1)
    old_steady = ((round1 == 2) & (round2 == 1)).sum(axis=1)
    same_seat = ((round1 == round2) & (round1 > 0)).sum(axis=1)
    count1 = (round1 >= 0).sum(axis=1)
    count2 = (round2 >= 0).sum(axis=1)
    points1 = (round1 == 1).sum(axis=1) + 0.5 * (round1 == 0).sum(axis=1)
    points2 = (round2 == 2).sum(axis=1) + 0.5 * (round2 == 0).sum(axis=1)
    share1 = points1 / np.maximum(count1, 1)
    share2 = points2 / np.maximum(count2, 1)
    known = (count1 > 0) & (count2 > 0)
    fair = np.where(known, (points1 + points2) / np.maximum(count1 + count2, 1), -1.0)
    lean = np.where(known, (share1 - share2) / 2, 0.0)
    return new_steady, old_steady, same_seat, fair, lean


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        judges, n = int(data[at]), int(data[at + 1])
        at += 2
        both = data[at:at + 2 * judges * n].reshape(2, judges, n)
        at += 2 * judges * n
        for row in zip(*judge_report(both[0], both[1])):
            print("%d %d %d %.6f %.6f" % tuple(row))


main()
