import sys

NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
CYCLE = 146097  # days in 400 Gregorian years: 400 * 365 + 97 leap days
out = []


def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def month_len(m, y):
    return 29 if m == 2 and is_leap(y) else MONTH[m]


def year_len(y):
    return 366 if is_leap(y) else 365


def days_before_year(y):
    # Days from 1 January 1900 to 1 January of year y (y >= 1900).
    p = y - 1
    leaps = (p // 4 - p // 100 + p // 400) - (1899 // 4 - 1899 // 100 + 1899 // 400)
    return 365 * (y - 1900) + leaps


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    for _ in range(q):
        day, mon, y, d = (int(x) for x in data[pos:pos + 4])
        pos += 4
        off = day - 1
        for m in range(1, mon):
            off += month_len(m, y)
        wd = (days_before_year(y) + off + d) % 7     # 1 January 1900 was a Monday
        rest = off + d                               # days after 1 January of year y
        y += 400 * (rest // CYCLE)
        rest %= CYCLE                                                          # viz: jump
        while rest >= year_len(y):
            rest -= year_len(y)
            y += 1                                                             # viz: year
        m = 1
        while rest >= month_len(m, y):
            rest -= month_len(m, y)
            m += 1                                                             # viz: month
        out.append(f"{rest + 1} {m} {y} {NAMES[wd]}")                          # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
