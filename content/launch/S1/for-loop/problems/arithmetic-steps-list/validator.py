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
if len(parts) != 3:
    fail(f"expected 3 numbers, got {len(parts)}")
for p in parts:
    if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number in plain form")
a, d, c = (int(p) for p in parts)
if not -10**9 <= a <= 10**9:
    fail(f"a = {a} is outside -500000000..500000000")
if not -10**9 <= d <= 10**9:
    fail(f"d = {d} is outside -500000000..500000000")
if not 1 <= c <= 50000:
    fail(f"c = {c} is outside 1..50000")
