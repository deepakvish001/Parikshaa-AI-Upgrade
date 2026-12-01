import sys

data = sys.stdin.read().split()
d, m, y = int(data[0]), int(data[1]), int(data[2])
leap = y % 4 == 0 and y % 100 != 0      # forgets "or divides by 400": 2000 is not a leap year here
long31 = m == 1 or m == 3 or m == 5 or m == 7 or m == 8 or m == 10 or m == 12
short30 = m == 4 or m == 6 or m == 9 or m == 11
if m < 1 or m > 12:
    print("INVALID")
else:
    max_day = 28
    if long31:
        max_day = 31
    if short30:
        max_day = 30
    if m == 2 and leap:
        max_day = 29
    if d <= max_day:
        print("VALID")
    else:
        print("INVALID")
