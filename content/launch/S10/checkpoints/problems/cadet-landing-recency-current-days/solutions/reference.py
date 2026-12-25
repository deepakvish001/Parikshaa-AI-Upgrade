import sys


def current_days(k, w, days):
    # days: the landing days in any order. Return the number of current days.
    days = sorted(days)
    total = 0
    counted = 0
    for i in range(len(days) - k + 1):
        start = max(days[i + k - 1], counted + 1)
        end = days[i] + w - 1
        if start <= end:  # viz: group
            total += end - start + 1
            counted = end
    return total


def main():
    data = sys.stdin.read().split()
    n, k, w = int(data[0]), int(data[1]), int(data[2])
    days = [int(x) for x in data[3:3 + n]]
    print(current_days(k, w, days))


main()
