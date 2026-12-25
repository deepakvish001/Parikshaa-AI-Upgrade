import sys
from datetime import datetime


def slip(admit, leave):
    fmt = "%d/%m/%Y %H:%M"
    try:
        start = datetime.strptime(admit, fmt)
        end = datetime.strptime(leave, fmt)
    except ValueError:
        return "INVALID"
    if end < start:
        return "INVALID"
    gap = end - start
    hours, rest = divmod(gap.seconds, 3600)
    nights = (end.date() - start.date()).days
    sundays = end.toordinal() // 7 - (start.toordinal() - 1) // 7
    return f"{end:%Y-%m-%d %a} {gap.days}d {hours}h {rest // 60}m {nights} {sundays}"


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        d1, t1, d2, t2 = lines[i].split()
        print(slip(d1 + " " + t1, d2 + " " + t2))


main()
