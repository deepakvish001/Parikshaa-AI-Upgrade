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
s = lines[0]
if not re.fullmatch(r"[a-z]+", s):
    fail("line 1 is not a non-empty string of lowercase letters a..z")
n = len(s)
if n > 200000:
    fail(f"the line has {n} letters, more than 200000")
if not re.fullmatch(r"[1-9][0-9]*", lines[1]):
    fail(f"line 2 {lines[1]!r} is not a positive integer")
k = int(lines[1])
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..{n}")
