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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} numbers on line 2, got {len(parts)}")
prev = 0
for i, s in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", s):
        fail(f"number {i + 1}: {s!r} is not a positive integer")
    v = int(s)
    if v > 10**9:
        fail(f"number {i + 1}: {v} is above 10^9")
    if v < prev:
        fail(f"number {i + 1}: {v} is smaller than the number before it, {prev}")
    prev = v
