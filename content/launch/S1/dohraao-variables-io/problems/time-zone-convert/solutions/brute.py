# Lets the date-and-time library do the clock arithmetic: start on some day at hh:mm,
# add d minutes (d may be negative), and print the new time of day.
import sys
from datetime import datetime, timedelta

data = sys.stdin.read().split()
hh, mm, d = int(data[0]), int(data[1]), int(data[2])
start = datetime(2026, 1, 15, hh, mm)
print((start + timedelta(minutes=d)).strftime("%H:%M"))
