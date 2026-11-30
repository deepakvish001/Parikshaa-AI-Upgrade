import sys

# Brute force: walk the calendar one day at a time from the issue date to the return date,
# and add the fine of each day: days 1..14 free, 15..30 cost 2, from day 31 on cost 5.
MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def month_length(m, y):
    if m == 2 and y % 4 == 0 and (y % 100 != 0 or y % 400 == 0):
        return 29
    return MONTH_DAYS[m - 1]


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    d, m, y = int(a[0:2]), int(a[3:5]), int(a[6:10])
    end = (int(b[6:10]), int(b[3:5]), int(b[0:2]))
    day, fine = 0, 0
    while (y, m, d) < end:
        d += 1
        if d > month_length(m, y):
            d, m = 1, m + 1
            if m > 12:
                m, y = 1, y + 1
        day += 1
        if day > 30:
            fine += 5
        elif day > 14:
            fine += 2
    out.append(str(fine))
print("\n".join(out))
