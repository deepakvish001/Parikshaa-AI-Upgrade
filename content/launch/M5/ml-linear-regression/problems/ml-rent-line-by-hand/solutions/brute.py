import sys


def rent_line(size, rent):
    n = len(size)
    sx = sum(size)
    sy = sum(rent)
    top = n * sum(x * y for x, y in zip(size, rent)) - sx * sy
    low = n * sum(x * x for x in size) - sx * sx
    if low == 0:
        return 0.0, sy / n
    return top / low, (sy * low - top * sx) / (n * low)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        size = [int(v) for v in data[at + 1:at + 1 + n]]
        rent = [int(v) for v in data[at + 1 + n:at + 1 + 2 * n]]
        at += 1 + 2 * n
        slope, intercept = rent_line(size, rent)
        print("%.6f %.6f" % (slope, intercept))


main()
