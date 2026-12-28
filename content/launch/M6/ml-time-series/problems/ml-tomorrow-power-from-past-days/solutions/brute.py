import sys


def power_table(load, lags, window):
    rows, target = [], []
    for day in range(len(load)):
        if any(day - g < 0 for g in lags) or day - window < 0:
            continue
        row = [load[day - g] for g in lags]
        s = 0.0
        for back in range(1, window + 1):
            s += load[day - back]
        row.append(s / window)
        rows.append(row)
        target.append(load[day])
    return rows, target


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, window = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        lags = [int(x) for x in data[at:at + k]]
        at += k
        load = [float(x) for x in data[at:at + n]]
        at += n
        rows, target = power_table(load, lags, window)
        print(len(rows))
        for row, y in zip(rows, target):
            print(" ".join("%.6f" % v for v in row + [y]))


main()
