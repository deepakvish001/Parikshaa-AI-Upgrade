import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    gain = [int(x) for x in data[2:2 + n]]
    rest = [int(x) for x in data[2 + n:2 + 2 * n]]
    best = 0

    def go(day, last, left, waiver, total):
        nonlocal best
        if day == n:
            best = max(best, total)
            return
        go(day + 1, last, left, waiver, total)
        if left:
            if last < 0 or day > last + rest[last]:
                go(day + 1, day, left - 1, waiver, total + gain[day])
            elif waiver:
                go(day + 1, day, left - 1, 0, total + gain[day])

    sys.setrecursionlimit(10000)
    go(0, -1, k, 1, 0)
    print(best)


main()
