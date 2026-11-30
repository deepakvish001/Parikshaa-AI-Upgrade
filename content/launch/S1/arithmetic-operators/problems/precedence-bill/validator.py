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
    fail(f"expected 3 numbers separated by single spaces, got {len(parts)} parts")
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
p, q, d = map(int, parts)
if not 1 <= p <= 10000:
    fail(f"p = {p} is outside 1..10000")
if not 1 <= q <= 100:
    fail(f"q = {q} is outside 1..100")
if not 0 <= d <= 100:
    fail(f"d = {d} is outside 0..100")
