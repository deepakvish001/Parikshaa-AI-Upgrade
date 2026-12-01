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
    fail(f"expected a letter and a number separated by a single space, got {len(parts)} parts")
if not re.fullmatch(r"[A-Z]", parts[0]):
    fail(f"z = {parts[0]!r} is not one capital letter")
if not re.fullmatch(r"[1-9][0-9]*", parts[1]):
    fail(f"g = {parts[1]!r} is not a positive whole number without leading zeros")
g = int(parts[1])
if not 1 <= g <= 30000:
    fail(f"g = {g} is outside 1..30000")
