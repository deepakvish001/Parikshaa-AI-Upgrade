import sys

FREE_DAYS = 14
CHEAP_DAYS = 16  # late days 1..16 are days 15..30 of the loan, at 2 rupees
MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def is_leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def day_number(text):
    # "DD-MM-YYYY" -> the number of days from 01-01-2000 to this date.
    dd, mm, yyyy = int(text[0:2]), int(text[3:5]), int(text[6:10])
    days = 0
    for y in range(2000, yyyy):
        days += 366 if is_leap(y) else 365
    for m in range(1, mm):
        days += MONTH_DAYS[m - 1]
        if m == 2 and is_leap(yyyy):
            days += 1
    return days + dd - 1


def fine_for(borrowed):
    late = borrowed - FREE_DAYS
    if late <= 0:
        return 0
    cheap = min(late, CHEAP_DAYS)
    return 2 * cheap + 5 * (late - cheap)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        issue, back = data[1 + 2 * k].decode(), data[2 + 2 * k].decode()
        # The issue day itself is not a borrowed day: 01-03 to 10-03 is 9 days.
        borrowed = day_number(back) - day_number(issue)  # viz: days
        fine = fine_for(borrowed)
        out.append(str(fine))  # viz: fine
    sys.stdout.write("\n".join(out) + "\n")


main()
