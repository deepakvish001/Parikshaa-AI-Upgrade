import sys


def feels(t, h):
    return t + (h - 60) // 4 if h > 60 else t


def hot_days(t, h, limit):
    days = 0
    for i in range(len(t)):
        if feels(t[i], h[i]) >= limit:  # viz: day
            days += 1
    return days


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    print(hot_days(data[2:2 + n], data[2 + n:2 + 2 * n], limit))


main()
