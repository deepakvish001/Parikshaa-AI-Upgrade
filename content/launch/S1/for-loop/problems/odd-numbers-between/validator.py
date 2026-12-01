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
    fail(f"expected 2 numbers separated by a single space, got {len(parts)} parts")
for p in parts:
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{p!r} is not a positive whole number without leading zeros")
a, b = int(parts[0]), int(parts[1])
if not 1 <= a <= 100000:
    fail(f"a = {a} is outside 1..100000")
if not 1 <= b <= 100000:
    fail(f"b = {b} is outside 1..100000")
if a > b:
    fail(f"a = {a} is bigger than b = {b}")
