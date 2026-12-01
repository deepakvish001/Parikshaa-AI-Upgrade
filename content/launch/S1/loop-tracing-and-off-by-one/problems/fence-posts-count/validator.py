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
L, g = int(parts[0]), int(parts[1])
if not 1 <= L <= 1000000:
    fail(f"L = {L} is outside 1..1000000")
if not 1 <= g <= 1000000:
    fail(f"g = {g} is outside 1..1000000")
if L % g != 0:
    fail(f"g = {g} does not divide L = {L}")
