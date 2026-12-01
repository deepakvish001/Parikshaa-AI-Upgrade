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
    fail(f"first line {lines[0]!r} is not 1 positive integer")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not re.fullmatch(r"[a-z]+", lines[1]):
    fail("line 2 is not a string of lowercase letters a-z")
if len(lines[1]) != n:
    fail(f"line 2 has {len(lines[1])} letters, expected {n}")
