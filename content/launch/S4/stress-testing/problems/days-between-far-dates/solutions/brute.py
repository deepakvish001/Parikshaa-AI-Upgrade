import sys

# Plainly correct: put the 2 dates in order, then walk the years from the earlier year to the
# later one, adding 365 or 366 for each, and fix the start and end with the day of the year.
MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def day_of_year(d, m, y):
    t = d
    for k in range(1, m):
        t += MONTH[k] + (1 if k == 2 and leap(y) else 0)
    return t


data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    d1, m1, y1, d2, m2, y2 = map(int, data[1 + 6 * k:7 + 6 * k])
    a, b = (y1, m1, d1), (y2, m2, d2)
    if a > b:
        a, b = b, a
    days = 0
    for y in range(a[0], b[0]):
        days += 366 if leap(y) else 365
    days += day_of_year(b[2], b[1], b[0]) - day_of_year(a[2], a[1], a[0])
    out.append(days)
print("\n".join(map(str, out)))
