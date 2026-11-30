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
    fail(f"T = {lines[0]!r} is not a positive whole number without leading zeros")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"T = {t} is outside 1..10^4")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines (T, then 1 line per case), got {len(lines)}")
for c in range(t):
    parts = lines[1 + c].split(" ")
    if len(parts) != 2:
        fail(f"case {c + 1}: expected 2 numbers separated by a single space, got {lines[1 + c]!r}")
    for p in parts:
        if not re.fullmatch(r"[1-9][0-9]*", p):
            fail(f"case {c + 1}: {p!r} is not a positive whole number without leading zeros")
        if not 1 <= int(p) <= 1000000000:
            fail(f"case {c + 1}: {p} is outside 1..10^9")
