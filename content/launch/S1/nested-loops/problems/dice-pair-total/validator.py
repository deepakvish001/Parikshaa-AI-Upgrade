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
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{p!r} is not a positive whole number without leading zeros")
a, b, s = (int(p) for p in parts)
if not 1 <= a <= 1000:
    fail(f"a = {a} is outside 1..1000")
if not 1 <= b <= 1000:
    fail(f"b = {b} is outside 1..1000")
if not 1 <= s <= 2000:
    fail(f"s = {s} is outside 1..2000")
