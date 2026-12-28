import sys


def nearest(v):
    low = int(v // 1)
    part = v - low
    if part < 0.5 or (part == 0.5 and low % 2 == 0):
        return low
    return low + 1


def loss(numbers, b):
    big = max(abs(v) for v in numbers)
    if big == 0:
        return 0.0
    gap = big / (2 ** (b - 1) - 1)
    total = 0.0
    for v in numbers:
        total += (v - gap * nearest(v / gap)) ** 2
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, b, g = (int(v) for v in data[at:at + 4])
        at += 4
        rows = []
        for i in range(r):
            rows.append([float(v) for v in data[at:at + c]])
            at += c
        whole = loss([v for row in rows for v in row], b)
        by_row = sum(loss(row, b) for row in rows)
        by_group = 0.0
        for row in rows:
            for start in range(0, c, g):
                by_group += loss(row[start:start + g], b)
        print("%.9f %.9f %.9f" % (whole / (r * c), by_row / (r * c), by_group / (r * c)))


main()
