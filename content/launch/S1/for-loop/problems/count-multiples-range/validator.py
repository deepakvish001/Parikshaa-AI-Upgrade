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
a, b, k = (int(p) for p in parts)
for name, value in (("a", a), ("b", b), ("k", k)):
    if not 1 <= value <= 1000000:
        fail(f"{name} = {value} is outside 1..1000000")
if a > b:
    fail(f"a = {a} is bigger than b = {b}")
