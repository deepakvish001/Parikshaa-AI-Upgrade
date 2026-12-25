import sys
from datetime import date, timedelta


def show(d):
    return "%d/%d/%d" % (d.day, d.month, d.year)


def main():
    data = list(map(int, sys.stdin.read().split()))
    one = timedelta(days=1)
    for i in range(data[0]):
        day, month, year = data[1 + 3 * i: 4 + 3 * i]
        d = date(year, month, day)
        print(show(d), show(d + one), show(d + 3 * one))


main()
