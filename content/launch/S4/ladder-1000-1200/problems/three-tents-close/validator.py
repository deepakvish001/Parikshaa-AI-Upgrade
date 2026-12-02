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
head = lines[0].split(" ")
if len(head) != 2 or not re.fullmatch(r"[1-9][0-9]*", head[0]) or not re.fullmatch(r"0|[1-9][0-9]*", head[1]):
    fail(f"first line {lines[0]!r} must be n and d")
n, d = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 0 <= d <= 10**9:
    fail(f"d = {d} is outside 0..10^9")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} marks on line 2, got {len(parts)}")
prev = -1
for i, t in enumerate(parts):
    if not re.fullmatch(r"0|[1-9][0-9]*", t):
        fail(f"mark {i + 1}: {t!r} is not a non-negative integer")
    v = int(t)
    if v > 10**9:
        fail(f"mark {i + 1}: {v} is above 10^9")
    if v < prev:
        fail(f"mark {i + 1}: {v} is smaller than the mark before it")
    prev = v
