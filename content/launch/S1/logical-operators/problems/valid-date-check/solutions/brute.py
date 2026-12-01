# Asks Python's own calendar: datetime.date uses the same Gregorian rules for the years 1 to 9999,
# and it refuses a date that does not exist.
import datetime
import sys

data = sys.stdin.read().split()
d, m, y = int(data[0]), int(data[1]), int(data[2])
try:
    datetime.date(y, m, d)
    print("VALID")
except ValueError:
    print("INVALID")
