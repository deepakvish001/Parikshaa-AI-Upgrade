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
if len(parts) != 4:
    fail(f"expected 4 numbers separated by single spaces, got {len(parts)}")
for p in parts:
    if not re.fullmatch(r"[1-9][0-9]?", p):
        fail(f"coach number {p!r} must be a whole number from 1 to 99 with no leading zeros")
