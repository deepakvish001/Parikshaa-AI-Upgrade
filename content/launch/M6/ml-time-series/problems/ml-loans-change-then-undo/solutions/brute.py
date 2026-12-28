import sys


def change_and_back(loans, season, coming):
    y = [float(v) for v in loans]
    changes = []
    for day in range(season + 1, len(y)):
        changes.append(y[day] - y[day - season] - y[day - 1] + y[day - 1 - season])
    ahead = []
    for c in coming:
        day = len(y)
        value = c + y[day - season] + y[day - 1] - y[day - 1 - season]
        ahead.append(value)
        y = y + [value]
    return changes, ahead


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, season, h = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        loans = [int(x) for x in data[at:at + n]]
        at += n
        coming = [float(x) for x in data[at:at + h]]
        at += h
        changes, ahead = change_and_back(loans, season, coming)
        print(" ".join([str(len(changes))] + ["%.6f" % v for v in changes]))
        print(" ".join("%.6f" % v for v in ahead))


main()
