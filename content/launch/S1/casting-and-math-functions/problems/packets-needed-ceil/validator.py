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
if len(parts) != 2:
    fail(f"expected 2 numbers separated by a single space, got {len(parts)} parts")
for p in parts:
    if not re.fullmatch(r"0|[1-9][0-9]*", p):
        fail(f"{p!r} is not a whole number without leading zeros")
n, k = int(parts[0]), int(parts[1])
if not 0 <= n <= 10**9:
    fail(f"n = {n} is outside 0..10^9")
if not 1 <= k <= 10**6:
    fail(f"k = {k} is outside 1..10^6")
