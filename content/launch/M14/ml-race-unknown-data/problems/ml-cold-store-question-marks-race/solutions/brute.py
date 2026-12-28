import sys
import math


def spoil_chance(train, label, fresh):
    n, d = len(train), len(train[0])
    ones = sum(label)
    odds = [math.log(ones / (n - ones))] * len(fresh)
    for j in range(d):
        gone, mean, off, held = [0, 0], [0.0, 0.0], 0.0, 0
        for y in (0, 1):
            mine = [row[j] for row, l in zip(train, label) if l == y]
            values = [v for v in mine if v is not None]
            gone[y] = (len(mine) - len(values) + 1) / (len(mine) + 2)
            if values:
                mean[y] = sum(values) / len(values)
                off += sum((v - mean[y]) ** 2 for v in values)
                held += 1
        count = sum(row[j] is not None for row in train)
        var = off / max(1, count - 2)
        for i, row in enumerate(fresh):
            if row[j] is None:
                odds[i] += math.log(gone[1] / gone[0])
            else:
                odds[i] += math.log((1 - gone[1]) / (1 - gone[0]))
                if held == 2 and count > 4 and var > 1e-12:
                    odds[i] += ((row[j] - mean[0]) ** 2 - (row[j] - mean[1]) ** 2) / (2 * var)
    return [1 / (1 + math.exp(-max(-30.0, min(30.0, o)))) for o in odds]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        train, label, fresh = [], [], []
        for i in range(n + m):
            row = [None if v == "?" else float(v) for v in data[at:at + d]]
            at += d
            if i < n:
                train.append(row)
                label.append(int(data[at]))
                at += 1
            else:
                fresh.append(row)
        print(" ".join("%.6f" % v for v in spoil_chance(train, label, fresh)))


main()
