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
r, bl = int(parts[0]), int(parts[1])
if not 0 <= r <= 1000:
    fail(f"r = {r} is outside 0..1000")
if not 1 <= bl <= 300:
    fail(f"bl = {bl} is outside 1..300")
# The exact run rate r * 6 / bl must not be a rounding tie at 2 decimals: a 5 in the third decimal place with
# nothing after it (like 1 48 -> 0.125). Checked with whole numbers: r * 6000 / bl is a whole number ending in 5.
if (r * 6000) % bl == 0 and (r * 6000 // bl) % 10 == 5:
    fail(f"r * 6 / bl = {r * 6000 // bl / 1000} is an exact rounding tie at 2 decimals")
