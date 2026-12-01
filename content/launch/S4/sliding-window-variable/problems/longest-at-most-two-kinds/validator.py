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
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} types on line 2, got {len(parts)}")
for i, x in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", x):
        fail(f"tree {i + 1}: {x!r} is not a positive integer")
    if int(x) > 10**9:
        fail(f"tree {i + 1}: {x} is above 10^9")
