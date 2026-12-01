import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(1, n + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2 or not all(re.fullmatch(r"0|[1-9][0-9]*", t) for t in parts):
        fail(f"line {i + 1}: {lines[i]!r} is not 2 non-negative integers")
    s, e = int(parts[0]), int(parts[1])
    if not 0 <= s < e <= 10**9:
        fail(f"show {i}: need 0 <= s < e <= 10^9, got {s} {e}")
