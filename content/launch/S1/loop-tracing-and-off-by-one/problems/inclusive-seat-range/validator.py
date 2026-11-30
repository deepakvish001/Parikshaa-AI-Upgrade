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
    fail(f"expected 2 numbers separated by one space, got {lines[0]!r}")
for p in parts:
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{p!r} is not a positive whole number without leading zeros")
f, l = int(parts[0]), int(parts[1])
if not 1 <= f <= 1000000:
    fail(f"f = {f} is outside 1..1000000")
if not 1 <= l <= 1000000:
    fail(f"l = {l} is outside 1..1000000")
if f > l:
    fail(f"f = {f} is bigger than l = {l}")
