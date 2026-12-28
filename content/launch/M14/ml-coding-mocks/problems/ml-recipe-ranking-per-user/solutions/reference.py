import sys
import numpy as np


def order_quality(score, label, person):
    def grouped(group):
        order = np.lexsort((score, group))
        s, g, y = score[order], group[order], label[order]
        new_group = np.append(True, g[1:] != g[:-1])
        new_tie = new_group | np.append(True, s[1:] != s[:-1])
        gid = np.cumsum(new_group) - 1
        tie = np.cumsum(new_tie) - 1
        begin = np.flatnonzero(new_group)[gid]
        size = np.bincount(tie)
        place = np.flatnonzero(new_tie)[tie] - begin + (size[tie] + 1) / 2
        rows = np.bincount(gid)
        ones = np.bincount(gid, weights=y)
        total = np.bincount(gid, weights=place * y)
        fine = (ones > 0) & (ones < rows)
        if not fine.any():
            return -1.0
        rows, ones, total = rows[fine], ones[fine], total[fine]
        each = (total - ones * (ones + 1) / 2) / (ones * (rows - ones))
        return float((rows * each).sum() / rows.sum())

    return grouped(np.zeros_like(person)), grouped(person)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        score = np.array(data[at:at + n], dtype=np.float64)
        label = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        person = np.array(data[at + 2 * n:at + 3 * n], dtype=np.int64)
        at += 3 * n
        whole, joined = order_quality(score, label, person)
        print("%.6f %.6f" % (whole, joined))


main()
