# Asks Python's own calendar: datetime.date knows the Gregorian rules for the years 1 to 9999,
# and adding 1 day with timedelta does every rollover for us.
import datetime
import sys

data = sys.stdin.read().split()
d, m, y = int(data[0]), int(data[1]), int(data[2])
nxt = datetime.date(y, m, d) + datetime.timedelta(days=1)
print(nxt.day, nxt.month, nxt.year)
