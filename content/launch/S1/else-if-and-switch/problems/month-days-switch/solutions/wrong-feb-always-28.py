import sys

data = sys.stdin.read().split()
m, y = int(data[0]), int(data[1])
if m in (1, 3, 5, 7, 8, 10, 12):
    days = 31
elif m in (4, 6, 9, 11):
    days = 30
else:
    days = 28            # forgets leap years: February is never 29
print(days)
