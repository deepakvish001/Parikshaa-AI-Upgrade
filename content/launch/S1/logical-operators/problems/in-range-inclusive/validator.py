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
for p in parts:
    if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
x, lo, hi = (int(p) for p in parts)
for name, v in (("x", x), ("lo", lo), ("hi", hi)):
    if not -1000000000 <= v <= 1000000000:
        fail(f"{name} = {v} is outside -1000000000..1000000000")
if lo > hi:
    fail(f"lo = {lo} is greater than hi = {hi}")
