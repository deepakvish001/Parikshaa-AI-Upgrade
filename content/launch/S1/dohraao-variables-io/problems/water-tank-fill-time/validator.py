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
C, a, b = (int(x) for x in parts)
if not 1 <= C <= 10 ** 12:
    fail(f"C = {C} is outside 1..10^12")
if not 1 <= a <= 10 ** 6:
    fail(f"a = {a} is outside 1..10^6")
if not 0 <= b < a:
    fail(f"b = {b} must be at least 0 and less than a = {a}")
