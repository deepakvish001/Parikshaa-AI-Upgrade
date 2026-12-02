import re
import sys

CATS = {"misread", "edge-case", "overflow", "algorithm", "typo"}


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(1, n + 1):
    parts = lines[i].split(" ")
    if len(parts) != 3:
        fail(f"line {i + 1}: expected 3 fields")
    day, pid, cat = parts
    if not re.fullmatch(r"[1-9][0-9]*", day) or not 1 <= int(day) <= 10**9:
        fail(f"line {i + 1}: day {day!r} is not in 1..10^9")
    if not re.fullmatch(r"[A-Za-z0-9]{1,10}", pid):
        fail(f"line {i + 1}: problem id {pid!r} is not 1 to 10 letters or digits")
    if cat not in CATS:
        fail(f"line {i + 1}: {cat!r} is not one of the 5 categories")
