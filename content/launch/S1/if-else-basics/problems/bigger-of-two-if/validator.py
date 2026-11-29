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
    if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
for name, p in zip("ab", parts):
    v = int(p)
    if not -2147483648 <= v <= 2147483647:
        fail(f"{name} = {v} is outside -2147483648..2147483647")
