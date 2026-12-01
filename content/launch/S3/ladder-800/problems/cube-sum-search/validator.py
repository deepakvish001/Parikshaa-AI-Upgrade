import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 100:
    fail(f"t = {t} is outside 1..100")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
for i in range(t):
    s = lines[1 + i]
    if not POS.fullmatch(s) or len(s) > 13:
        fail(f"line {i + 2}: {s[:20]!r} is not a positive integer")
    if not 1 <= int(s) <= 10 ** 12:
        fail(f"line {i + 2}: x = {s} is outside 1..10^12")
