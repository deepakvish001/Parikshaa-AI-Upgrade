# Lets Python's calendar library answer: monthrange(y, m) returns (first weekday, number of days).
# It uses the Gregorian rules for every year from 1 to 9999.
import calendar
import sys

data = sys.stdin.read().split()
m, y = int(data[0]), int(data[1])
print(calendar.monthrange(y, m)[1])
