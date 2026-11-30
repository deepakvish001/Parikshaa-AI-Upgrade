import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail(f"expected 3 numbers separated by single spaces, got {len(parts)} parts")
for x in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", x):
        fail(f"{x!r} is not a whole number without leading zeros")
b, k, r = (int(x) for x in parts)
if not 0 <= b <= 10**12:
    fail(f"b = {b} is outside 0..10^12")
if not 0 <= k <= 10**6:
    fail(f"k = {k} is outside 0..10^6")
if not 1 <= r <= 10**6:
    fail(f"r = {r} is outside 1..10^6")
