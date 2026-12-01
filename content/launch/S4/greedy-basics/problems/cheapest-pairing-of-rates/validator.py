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
num = r"[1-9][0-9]*"
if not re.fullmatch(num, lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
for row, name in ((1, "a"), (2, "b")):
    parts = lines[row].split(" ")
    if len(parts) != n:
        fail(f"line {row + 1}: expected {n} values of {name}, got {len(parts)}")
    for i, t in enumerate(parts):
        if not re.fullmatch(num, t) or not 1 <= int(t) <= 10**6:
            fail(f"{name}[{i + 1}] = {t!r} is not an integer in 1..10^6")
