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
for name, v in zip("pxy", parts):
    if not re.fullmatch(r"0|[1-9][0-9]*", v):
        fail(f"{name} = {v!r} is not a whole number without leading zeros")
p, x, y = (int(v) for v in parts)
if not 1 <= p <= 1000000:
    fail(f"p = {p} is outside 1..1000000")
if not 0 <= x <= p:
    fail(f"x = {x} is outside 0..p (p = {p})")
if not 0 <= y <= 100:
    fail(f"y = {y} is outside 0..100")
