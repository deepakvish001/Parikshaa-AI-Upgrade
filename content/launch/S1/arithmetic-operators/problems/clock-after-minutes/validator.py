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
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
h, m, k = map(int, parts)
if not 0 <= h <= 23:
    fail(f"h = {h} is outside 0..23")
if not 0 <= m <= 59:
    fail(f"m = {m} is outside 0..59")
if not 0 <= k <= 1000000:
    fail(f"k = {k} is outside 0..1000000")
