import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?[1-9]\d*|0")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9]\d*", lines[0]) or int(lines[0]) > 80000:
    fail(f"n = {lines[0]!r} is outside 1..80000")
n = int(lines[0])
a = lines[1].split(" ")
if len(a) != n:
    fail(f"expected {n} readings, got {len(a)}")
for i, x in enumerate(a):
    if not INT.fullmatch(x) or not -2**31 <= int(x) <= 2**31 - 1:
        fail(f"reading {i + 1} = {x!r} is not a 32-bit signed integer")
