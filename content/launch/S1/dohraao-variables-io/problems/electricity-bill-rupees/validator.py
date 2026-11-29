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
for x in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", x):
        fail(f"{x!r} is not a whole number without leading zeros")
p, c, q = (int(x) for x in parts)
if not 0 <= p <= c <= 10 ** 12:
    fail(f"need 0 <= p <= c <= 10^12, got p = {p}, c = {c}")
if not 1 <= q <= 2000:
    fail(f"q = {q} is outside 1..2000")
