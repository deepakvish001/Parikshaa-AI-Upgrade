import math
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
p = lines[0]
if not re.fullmatch(r"[1-9][0-9]*", p):
    fail(f"{p!r} is not a positive whole number without leading zeros")
a = int(p)
if not 1 <= a <= 10**12:
    fail(f"a = {a} is outside 1..10^12")
s = math.isqrt(a)
if s * s != a:
    fail(f"a = {a} is not a perfect square")
