import sys

# CUM[m] = days in the months before month m of a year that is not leap
CUM = [0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]


def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def day_number(d, m, y):
    # day 1 is 1 January of year 1; p full years come before year y
    p = y - 1
    n = 365 * p + p // 4 - p // 100 + p // 400 + CUM[m] + d
    if m > 2 and is_leap(y):
        n += 1   # 29 February of this year is already behind us
    return n


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    pos = 1
    for _ in range(q):
        d1, m1, y1, d2, m2, y2 = map(int, data[pos:pos + 6])
        pos += 6
        n1 = day_number(d1, m1, y1)
        n2 = day_number(d2, m2, y2)   # viz: numbers
        ans = abs(n2 - n1)
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
