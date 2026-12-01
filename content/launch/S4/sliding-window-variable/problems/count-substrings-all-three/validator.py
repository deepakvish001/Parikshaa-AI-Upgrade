import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0][:20]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 500000:
    fail(f"n = {n} is outside 1..500000")
s = lines[1]
if len(s) != n:
    fail(f"the string has length {len(s)}, expected {n}")
if not re.fullmatch(r"[RGB]+", s):
    fail("the string has a character other than R, G, B")
