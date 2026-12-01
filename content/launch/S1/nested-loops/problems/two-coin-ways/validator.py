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
    fail(f"expected 3 numbers separated by single spaces, got {lines[0]!r}")
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
a, x, y = (int(p) for p in parts)
if not 0 <= a <= 10 ** 6:
    fail(f"a = {a} is outside 0..10^6")
if not 1 <= x <= 10 ** 6:
    fail(f"x = {x} is outside 1..10^6")
if not 1 <= y <= 10 ** 6:
    fail(f"y = {y} is outside 1..10^6")
