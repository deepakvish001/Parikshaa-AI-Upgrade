import calendar
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail(f"expected d m y separated by single spaces, got {len(parts)} parts")
for p in parts:
    if not p.isdigit() or not p.isascii() or p[0] == "0":
        fail(f"{p!r} is not a whole number without a leading zero")
d, m, y = map(int, parts)
if not 1900 <= y <= 2100:
    fail(f"year {y} is outside 1900..2100")
if not 1 <= m <= 12:
    fail(f"month {m} is outside 1..12")
if not 1 <= d <= calendar.monthrange(y, m)[1]:
    fail(f"day {d} does not exist in month {m} of {y}")
