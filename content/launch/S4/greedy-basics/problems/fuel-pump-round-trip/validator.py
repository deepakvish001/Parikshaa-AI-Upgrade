import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
for row, name in ((1, "g"), (2, "c")):
    parts = lines[row].split(" ")
    if len(parts) != n:
        fail(f"expected {n} values of {name} on line {row + 1}, got {len(parts)}")
    for i, t in enumerate(parts):
        if not re.fullmatch(r"0|[1-9][0-9]*", t):
            fail(f"{name}[{i + 1}]: {t!r} is not a non-negative integer")
        if int(t) > 10**9:
            fail(f"{name}[{i + 1}]: {t} is above 10^9")
