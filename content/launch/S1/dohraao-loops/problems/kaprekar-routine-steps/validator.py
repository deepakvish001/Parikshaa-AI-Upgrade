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
if not re.fullmatch(r"[1-9][0-9]{3}", lines[0]):
    fail(f"n = {lines[0]!r} is not a 4-digit whole number from 1000 to 9999")
if lines[0] == lines[0][0] * 4:
    fail(f"n = {lines[0]} has all 4 digits the same")
