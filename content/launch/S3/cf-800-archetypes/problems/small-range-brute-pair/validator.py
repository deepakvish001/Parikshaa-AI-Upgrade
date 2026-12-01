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
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines for t = {t}, got {len(lines)}")
for i in range(t):
    parts = lines[1 + i].split(" ")
    if len(parts) != 2 or not all(POS.fullmatch(v) for v in parts):
        fail(f"line {i + 2}: {lines[1 + i]!r} is not 'x p'")
    x, p = map(int, parts)
    if not 1 <= x <= 10**9:
        fail(f"line {i + 2}: x = {x} is outside 1..10^9")
    if not 1 <= p <= 10**9:
        fail(f"line {i + 2}: p = {p} is outside 1..10^9")
