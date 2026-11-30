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
    fail(f"expected 3 numbers separated by a single space, got {len(parts)} parts")
for p in parts:
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{p!r} is not a positive whole number without leading zeros")
n, r, c = (int(p) for p in parts)
if not 1 <= n <= 10 ** 9:
    fail(f"n = {n} is outside 1..1000000000")
if not 1 <= r <= n:
    fail(f"r = {r} is outside 1..n")
if not 1 <= c <= n:
    fail(f"c = {c} is outside 1..n")
