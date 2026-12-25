import sys
from datetime import datetime, timedelta

NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]


def read(day, clock):
    d, m, y = (int(x) for x in day.split("/"))
    h, mi = (int(x) for x in clock.split(":"))
    return datetime(y, m, d, h, mi)


data = sys.stdin.read().split()
for i in range(int(data[0])):
    d1, t1, d2, t2 = data[1 + 4 * i:5 + 4 * i]
    try:
        a = read(d1, t1)
        b = read(d2, t2)
    except ValueError:
        print("INVALID")
        continue
    if a > b:
        print("INVALID")
        continue
    day = a.date()
    nights = 0
    sundays = 1 if day.weekday() == 6 else 0
    while day < b.date():
        day = day + timedelta(days=1)
        nights += 1
        if day.weekday() == 6:
            sundays += 1
    total = (b.toordinal() - a.toordinal()) * 1440 + (b.hour - a.hour) * 60 + b.minute - a.minute
    print("%04d-%02d-%02d %s %dd %dh %dm %d %d" % (b.year, b.month, b.day, NAMES[b.weekday()],
          total // 1440, total % 1440 // 60, total % 60, nights, sundays))
