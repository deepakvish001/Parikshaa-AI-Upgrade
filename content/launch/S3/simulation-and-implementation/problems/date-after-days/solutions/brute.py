import sys

# Plainly correct and slow: count the days from 1 January 1900 (a Monday) to the
# start date year by year and month by month, then turn the calendar 1 day at a
# time, d times. Only for tests with small d.
NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


def leap(y):
    if y % 400 == 0:
        return True
    if y % 100 == 0:
        return False
    return y % 4 == 0


def days_in(m, y):
    if m == 2:
        return 29 if leap(y) else 28
    if m in (4, 6, 9, 11):
        return 30
    return 31


data = sys.stdin.read().split()
q = int(data[0])
lines = []
for i in range(q):
    day, mon, y, d = (int(x) for x in data[1 + 4 * i:5 + 4 * i])
    count = 0
    for yy in range(1900, y):
        count += 366 if leap(yy) else 365
    for mm in range(1, mon):
        count += days_in(mm, y)
    count += day - 1
    for _ in range(d):
        day += 1
        if day > days_in(mon, y):
            day = 1
            mon += 1
            if mon > 12:
                mon = 1
                y += 1
    lines.append(f"{day} {mon} {y} {NAMES[(count + d) % 7]}")
print("\n".join(lines))
