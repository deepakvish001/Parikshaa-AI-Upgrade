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
if not 2 <= n <= 200000:
    fail(f"n = {n} is outside 2..200000")
if n % 2 != 0:
    fail(f"n = {n} is odd")
s = lines[1]
if not re.fullmatch(r"[LR]+", s):
    fail("the tape must use only the letters L and R")
if len(s) != n:
    fail(f"the tape has {len(s)} letters, expected {n}")
if s.count("L") != s.count("R"):
    fail(f"the tape has {s.count('L')} L and {s.count('R')} R, they must be equal")
