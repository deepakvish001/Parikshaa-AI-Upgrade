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
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{p!r} is not a positive whole number without leading zeros")
d, s = int(parts[0]), int(parts[1])
if not 1 <= d <= 1000000:
    fail(f"d = {d} is outside 1..1000000")
if not 1 <= s <= 1000:
    fail(f"s = {s} is outside 1..1000")
# The answer is printed as a whole number made with whole-number maths, so there is no decimal print and no
# floating rounding tie to avoid. An exact half (like 1 120 -> 0.5 minutes) is allowed: the rule says it rounds up.
