import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9][0-9]*")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected exactly 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"n {lines[0]!r} is not a positive whole number")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"expected {n} readings separated by single spaces, got {len(parts)}")
for p in parts:
    if not INT.fullmatch(p):
        fail(f"reading {p!r} is not a whole number")
    if not -10 ** 9 <= int(p) <= 10 ** 9:
        fail(f"reading {p} is outside -10^9..10^9")
