import sys


def first_clash(start, end):
    # start[i], end[i] belong to meeting i + 1. Return the two diary numbers, or (0, 0).
    meets = sorted((start[i], end[i], i + 1) for i in range(len(start)))
    meets.sort(key=lambda m: m[2])
    meets.sort(key=lambda m: m[0])
    for k in range(1, len(meets)):
        before, now = meets[k - 1], meets[k]
        if now[0] < before[1]:  # viz: look
            return before[2], now[2]
    return 0, 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = [int(x) for x in data[1 : 2 * n + 1 : 2]]
    end = [int(x) for x in data[2 : 2 * n + 2 : 2]]
    print(*first_clash(start, end))


main()
