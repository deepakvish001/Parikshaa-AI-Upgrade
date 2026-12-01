import sys

DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def is_leap(y):
    return (y % 4 == 0 and y % 100 != 0) or y % 400 == 0


def days_in_month(m, y):
    if m == 2 and is_leap(y):
        return 29
    return DAYS[m]


# year_start[k] = how many days come before 1 January of year 2000 + k.
year_start = [0] * 101
for k in range(1, 101):
    year_start[k] = year_start[k - 1] + (366 if is_leap(2000 + k - 1) else 365)


def day_number(d, m, y):
    # The position of a date counted from 1 January 2000, which is day 1.
    total = year_start[y - 2000]
    for month in range(1, m):
        total += days_in_month(month, y)
    return total + d


def parse(text):
    # "DD-MM-YYYY" -> (day, month, year), cut by fixed positions.
    return int(text[0:2]), int(text[3:5]), int(text[6:10])


def main():
    data = sys.stdin.buffer.read().decode().split()
    t = int(data[0])
    out = []
    for k in range(t):
        issue, today = data[1 + 2 * k], data[2 + 2 * k]
        d1, m1, y1 = parse(issue)
        d2, m2, y2 = parse(today)
        issue_day = day_number(d1, m1, y1)  # viz: issue
        today_day = day_number(d2, m2, y2)  # viz: today
        gap = today_day - issue_day
        verdict = "VALID" if gap <= 30 else "EXPIRED"
        out.append(verdict)  # viz: verdict
    sys.stdout.write("\n".join(out) + "\n")


main()
