import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def days_in(m, y):
    if m == 2:
        return 29 if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0 else 28
    return 30 if m in (4, 6, 9, 11) else 31


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
for i in range(n):
    date, code = data[1 + 2 * i], data[2 + 2 * i]
    if not re.fullmatch(r"\d\d-\d\d-\d\d\d\d", date):
        fail(f"file {i + 1}: {date!r} is not DD-MM-YYYY")
    d, m, y = int(date[0:2]), int(date[3:5]), int(date[6:10])
    if not 1900 <= y <= 2100:
        fail(f"file {i + 1}: year {y} is outside 1900..2100")
    if not 1 <= m <= 12:
        fail(f"file {i + 1}: month {m} is outside 1..12")
    if not 1 <= d <= days_in(m, y):
        fail(f"file {i + 1}: {date} is not a real date")
    if not re.fullmatch(r"[a-z]{1,8}", code):
        fail(f"file {i + 1}: code {code!r} is not 1..8 lowercase letters")
