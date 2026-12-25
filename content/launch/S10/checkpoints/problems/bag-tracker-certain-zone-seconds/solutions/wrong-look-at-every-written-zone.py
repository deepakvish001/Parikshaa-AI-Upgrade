import sys


def certain_seconds(n, m, log):
    # log[i] is 0 for a missed second. Return the number of certain seconds, or -1.
    low = [v if v else 1 for v in log]
    high = [v if v else m for v in log]
    known = [(j, v) for j, v in enumerate(log) if v]
    for i in range(n):
        for j, v in known:
            low[i] = max(low[i], v - abs(i - j))
            high[i] = min(high[i], v + abs(i - j))
    certain = 0
    for i in range(n - 1, -1, -1):
        if i + 1 < n:
            low[i] = max(low[i], low[i + 1] - 1)
            high[i] = min(high[i], high[i + 1] + 1)
        if low[i] > high[i]:
            return -1
        certain += low[i] == high[i]  # viz: back
    return certain


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    print(certain_seconds(n, m, data[2:]))


main()
