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
    fail(f"expected 2 numbers b x, got {len(parts)} parts")
if not re.fullmatch(r"[0-9]+", parts[0]) or not 2 <= int(parts[0]) <= 10 or parts[0] != str(int(parts[0])):
    fail(f"b = {parts[0]!r} is not a base from 2 to 10")
b = int(parts[0])
if not re.fullmatch(r"0|[1-9][0-9]{0,17}", parts[1]):
    fail(f"x = {parts[1]!r} is not a whole number of 1 to 18 digits without leading zeros")
for ch in parts[1]:
    if int(ch) >= b:
        fail(f"digit {ch} of x is not less than the base {b}")
