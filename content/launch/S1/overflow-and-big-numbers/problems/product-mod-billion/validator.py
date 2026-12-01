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
a, b, m = (int(x) for x in parts)
if not 0 <= a <= 1000000000:
    fail(f"a = {a} is outside 0..1000000000")
if not 0 <= b <= 1000000000:
    fail(f"b = {b} is outside 0..1000000000")
if not 1 <= m <= 1000000000:
    fail(f"m = {m} is outside 1..1000000000")
