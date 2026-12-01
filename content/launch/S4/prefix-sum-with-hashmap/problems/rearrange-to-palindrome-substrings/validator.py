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
    fail("line 1 must hold 1 positive integer n")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
s = lines[1]
if not re.fullmatch(r"[a-z]+", s):
    fail("line 2 must be lowercase letters a-z only")
if len(s) != n:
    fail(f"the string has {len(s)} letters, expected {n}")
