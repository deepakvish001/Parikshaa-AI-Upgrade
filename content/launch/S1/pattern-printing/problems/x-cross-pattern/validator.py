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
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"n = {lines[0]!r} is not a positive whole number without leading zeros")
n = int(lines[0])
if not 1 <= n <= 99:
    fail(f"n = {n} is outside 1..99")
if n % 2 == 0:
    fail(f"n = {n} is even, but n must be odd")
