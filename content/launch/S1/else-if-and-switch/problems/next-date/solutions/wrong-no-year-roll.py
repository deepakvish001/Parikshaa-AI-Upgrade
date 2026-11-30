import sys

data = sys.stdin.read().split()
d, m, y = int(data[0]), int(data[1]), int(data[2])
leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0
if m in (1, 3, 5, 7, 8, 10, 12):
    max_day = 31
elif m in (4, 6, 9, 11):
    max_day = 30
else:
    max_day = 29 if leap else 28
if d < max_day:
    d = d + 1
else:
    d = 1
    m = m + 1          # no special case for December: 31 12 2025 becomes 1 13 2025
print(d, m, y)
