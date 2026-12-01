import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if len(lines[1]) != n:
    fail(f"the route has {len(lines[1])} letters, expected {n}")
if not re.fullmatch(r"[UDLR]+", lines[1]):
    fail("the route may hold only the letters U, D, L and R")
