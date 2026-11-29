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
if len(parts) != 2:
    fail(f"expected 2 numbers separated by a single space, got {len(parts)} parts")
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
h, m = int(parts[0]), int(parts[1])
if not 0 <= h <= 23:
    fail(f"h = {h} is outside 0..23")
if not 0 <= m <= 59:
    fail(f"m = {m} is outside 0..59")
# The answer is printed from whole numbers (half-degrees), never from a double, so there is no
# floating rounding tie at the printed place to avoid: every answer is exactly some whole number or .5.
