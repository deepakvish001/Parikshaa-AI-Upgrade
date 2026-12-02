import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
INT = re.compile(r"(0|[1-9][0-9]*)$")


def leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not INT.match(lines[0].strip()) or lines[0] != lines[0].strip():
    fail("line 1 must be q")
q = int(lines[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for k in range(1, q + 1):
    parts = lines[k].split(" ")
    if len(parts) != 6 or not all(INT.match(p) for p in parts):
        fail(f"line {k + 1}: expected 6 integers separated by single spaces")
    v = list(map(int, parts))
    for d, m, y in (v[0:3], v[3:6]):
        if not 1 <= y <= 10**9:
            fail(f"line {k + 1}: year {y} is outside 1..10^9")
        if not 1 <= m <= 12:
            fail(f"line {k + 1}: month {m} is outside 1..12")
        last = MONTH[m] + (1 if m == 2 and leap(y) else 0)
        if not 1 <= d <= last:
            fail(f"line {k + 1}: day {d} is not a day of month {m} in year {y}")
