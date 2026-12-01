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
    fail(f"expected {n} tickets on line 2, got {len(parts)}")
t = []
for i, s in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", s):
        fail(f"ticket {i + 1}: {s!r} is not a positive integer")
    v = int(s)
    if not 1 <= v <= 10**9:
        fail(f"ticket {i + 1}: {v} is outside 1..10^9")
    t.append(v)
missing = (max(t) - min(t) + 1) - len(set(t))
if missing > 100000:
    fail(f"{missing} numbers are missing, more than 10^5")
