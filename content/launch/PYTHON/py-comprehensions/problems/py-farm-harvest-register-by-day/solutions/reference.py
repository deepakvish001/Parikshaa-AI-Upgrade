import sys


def by_day(rows):
    width = max((len(row) for row in rows), default=0)
    days = [[] for _ in range(width)]
    for row in rows:
        for d, value in enumerate(row):
            days[d].append(value)
    return days


def main():
    lines = sys.stdin.read().split("\n")
    r = int(lines[0])
    rows = [list(map(int, lines[i].split()))[1:] for i in range(1, r + 1)]
    copy = [row[:] for row in rows]
    first = by_day(rows)
    for day in first:
        day.append(-1)
    days = by_day(rows)
    if rows != copy:
        print("rows were changed")
        return
    print("days", len(days))
    for day in days:
        print(*day)


main()
