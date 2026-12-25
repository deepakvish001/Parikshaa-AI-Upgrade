import datetime
import sys


def month_length(y, m):
    after = datetime.date(y + 1, 1, 1) if m == 12 else datetime.date(y, m + 1, 1)
    return (after - datetime.timedelta(days=1)).day


def main():
    lines = sys.stdin.read().split("\n")
    for row in lines[1:int(lines[0]) + 1]:
        start, gap, count = row.split()
        first = datetime.date.fromisoformat(start)
        month_end = (first + datetime.timedelta(days=1)).month != first.month
        got = []
        for i in range(1, int(count) + 1):
            years, m = divmod(first.month - 1 + int(gap) * i, 12)
            y, m = first.year + years, m + 1
            length = month_length(y, m)
            d = length if month_end or first.day > length else first.day
            got.append(datetime.date(y, m, d).isoformat())
        print(" ".join(got))


main()
