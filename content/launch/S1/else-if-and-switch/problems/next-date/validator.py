import re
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
    fail(f"expected 3 numbers separated by a single space, got {len(parts)} parts")
for name, p in zip(["d", "m", "y"], parts):
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{name} = {p!r} is not a positive whole number without leading zeros")
d, m, y = map(int, parts)
if not 1 <= y <= 9999:
    fail(f"y = {y} is outside 1..9999")
if not 1 <= m <= 12:
    fail(f"m = {m} is outside 1..12")
leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0
month_len = [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
if not 1 <= d <= month_len:
    fail(f"d = {d} does not exist in month {m} of year {y}")
if (d, m, y) == (31, 12, 9999):
    fail("31 12 9999 is not allowed: its next day is outside the years 1..9999")
