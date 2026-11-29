import datetime
import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not re.fullmatch(r"[0-9]{2}-[0-9]{2}-[0-9]{4}", s):
        fail(f"line {k + 1}: {s!r} is not DD-MM-YYYY")
    day, month, year = int(s[0:2]), int(s[3:5]), int(s[6:10])
    if not 1900 <= year <= 2099:
        fail(f"line {k + 1}: year {year} is outside 1900..2099")
    try:
        datetime.date(year, month, day)
    except ValueError:
        fail(f"line {k + 1}: {s} is not a real date")
