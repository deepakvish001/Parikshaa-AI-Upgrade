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
s, d, t = (int(p) for p in parts)
if not 0 <= s <= 10 ** 9:
    fail(f"s = {s} is outside 0..1000000000")
if not 1 <= d <= 10 ** 9:
    fail(f"d = {d} is outside 1..1000000000")
if not 0 <= t <= 10 ** 15:
    fail(f"t = {t} is outside 0..10^15")
if t - s > 10 ** 6 * d:
    fail("t - s is more than 10^6 * d: the answer would pass 10^6")
