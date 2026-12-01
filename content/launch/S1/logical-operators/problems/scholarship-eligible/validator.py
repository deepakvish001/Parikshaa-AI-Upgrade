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
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
m, y, s = (int(p) for p in parts)
if not 0 <= m <= 100:
    fail(f"m = {m} is outside 0..100")
if not 0 <= y <= 10000000:
    fail(f"y = {y} is outside 0..10000000")
if s not in (0, 1):
    fail(f"s = {s} is not 0 or 1")
