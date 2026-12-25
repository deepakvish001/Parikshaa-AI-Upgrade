import sys


def certain_places(n, t, e):
    order = sorted(range(n), key=lambda i: t[i])
    ranges = [(t[i] - e[i], t[i] + e[i]) for i in order]
    count = 0
    for i in range(n):
        left, right = ranges[i]
        if (i == 0 or ranges[i - 1][1] < left) and (i + 1 == n or ranges[i + 1][0] > right):
            count += 1
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(certain_places(n, data[1::2], data[2::2]))


main()
