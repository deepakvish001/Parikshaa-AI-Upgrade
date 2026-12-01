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
    fail(f"expected {1 + t} lines for t = {t}, got {len(lines)}")
for i in range(t):
    v = lines[1 + i]
    if not POS.fullmatch(v):
        fail(f"line {i + 2}: {v!r} is not 1 positive integer s")
    if not 1 <= int(v) <= 60:
        fail(f"line {i + 2}: s = {v} is outside 1..60")
