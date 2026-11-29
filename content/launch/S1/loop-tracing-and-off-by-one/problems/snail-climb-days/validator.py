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
h, u, d = int(parts[0]), int(parts[1]), int(parts[2])
if not 1 <= h <= 10 ** 18:
    fail(f"h = {h} is outside 1..10^18")
if not 1 <= u <= 10 ** 9:
    fail(f"u = {u} is outside 1..10^9")
if not 0 <= d < u:
    fail(f"d = {d} must be at least 0 and less than u = {u}")
