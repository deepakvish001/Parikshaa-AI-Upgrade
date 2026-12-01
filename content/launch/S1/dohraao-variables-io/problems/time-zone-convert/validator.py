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
    fail(f"expected 3 numbers separated by single spaces, got {len(parts)} parts")
for x in parts[:2]:
    if not re.fullmatch(r"0|[1-9][0-9]*", x):
        fail(f"{x!r} is not a whole number without leading zeros")
if not re.fullmatch(r"0|-?[1-9][0-9]*", parts[2]):
    fail(f"{parts[2]!r} is not a whole number (an optional minus sign, no leading zeros)")
hh, mm, d = (int(x) for x in parts)
if not 0 <= hh <= 23:
    fail(f"hh = {hh} is outside 0..23")
if not 0 <= mm <= 59:
    fail(f"mm = {mm} is outside 0..59")
if not -720 <= d <= 840:
    fail(f"d = {d} is outside -720..840")
