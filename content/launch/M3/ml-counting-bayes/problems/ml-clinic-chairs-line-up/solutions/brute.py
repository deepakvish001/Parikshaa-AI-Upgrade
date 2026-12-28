import sys


def seat_counts(n, k):
    lines = [1] + [0] * k
    groups = [1] + [0] * k
    for _ in range(n):
        for c in range(k, 0, -1):
            # the new patient stays out, or takes one of the c chairs
            lines[c] = lines[c] + c * lines[c - 1]
            groups[c] = groups[c] + groups[c - 1]
    return lines[k], groups[k]


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        lines, groups = seat_counts(n, k)
        print("%d %d" % (lines, groups))


main()
