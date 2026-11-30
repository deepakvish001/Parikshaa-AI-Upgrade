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
c, p, s = (int(x) for x in parts)
if not 0 <= c <= 100000:
    fail(f"c = {c} is outside 0..100000")
if not 1 <= p <= 100:
    fail(f"p = {p} is outside 1..100")
if not 0 <= s <= 1000000:
    fail(f"s = {s} is outside 0..1000000")
