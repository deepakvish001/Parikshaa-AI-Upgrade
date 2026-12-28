import sys


def late_together(first, second, limit):
    n = len(first)
    a = b = both = 0
    for x, y in zip(first, second):
        if x > limit:
            a += 1
            if y > limit:
                both += 1
        if y > limit:
            b += 1
    return a / n, b / n, both / n, (both * n - a * b) / (n * n)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, limit = int(data[at]), int(data[at + 1])
        first = [int(x) for x in data[at + 2:at + 2 + n]]
        second = [int(x) for x in data[at + 2 + n:at + 2 + 2 * n]]
        at += 2 + 2 * n
        print("%.6f %.6f %.6f %.6f" % late_together(first, second, limit))


main()
