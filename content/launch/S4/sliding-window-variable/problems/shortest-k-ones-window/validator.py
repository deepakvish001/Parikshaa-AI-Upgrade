import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
m = re.fullmatch(r"([1-9][0-9]*) ([1-9][0-9]*)", lines[0])
if not m:
    fail("line 1 must be 'n k' with 2 positive integers")
n, k = int(m.group(1)), int(m.group(2))
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= k <= 100:
    fail(f"k = {k} is outside 1..100")
s = lines[1]
if len(s) != n:
    fail(f"s has length {len(s)}, expected {n}")
if not re.fullmatch(r"[01]+", s):
    fail("s must hold only the characters 0 and 1")
