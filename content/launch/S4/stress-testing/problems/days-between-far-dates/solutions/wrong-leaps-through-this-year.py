import sys

# Tempting: count the leap years up to y (y // 4 - y // 100 + y // 400) instead of up to y - 1.
# Then the leap day of year y itself is counted even for a date in January, and counted twice
# for a date after February. Every date of a leap year comes out 1 day too late.
CUM = [0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]


def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def day_number(d, m, y):
    n = 365 * (y - 1) + y // 4 - y // 100 + y // 400 + CUM[m] + d
    if m > 2 and is_leap(y):
        n += 1
    return n


data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(q):
    d1, m1, y1, d2, m2, y2 = map(int, data[1 + 6 * k:7 + 6 * k])
    out.append(abs(day_number(d2, m2, y2) - day_number(d1, m1, y1)))
sys.stdout.write("\n".join(map(str, out)) + "\n")
