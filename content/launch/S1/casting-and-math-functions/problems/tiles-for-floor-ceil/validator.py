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
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{p!r} is not a positive whole number without leading zeros")
W, H, s = (int(p) for p in parts)
for name, v in (("W", W), ("H", H)):
    if not 1 <= v <= 10**6:
        fail(f"{name} = {v} is outside 1..10^6")
if not 1 <= s <= 10**4:
    fail(f"s = {s} is outside 1..10^4")
