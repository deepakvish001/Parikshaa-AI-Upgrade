import sys


def fill_gaps(readings):
    total = 0.0
    count = 0
    for x in readings:
        if x is not None:
            total += x
            count += 1
    average = total / count if count > 0 else 0.0
    return [average if x is None else x for x in readings]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        readings = [None if w == "nan" else float(w) for w in data[at:at + n]]
        at += n
        print(readings.count(None))
        print(" ".join("%.6f" % x for x in fill_gaps(readings)))


main()
