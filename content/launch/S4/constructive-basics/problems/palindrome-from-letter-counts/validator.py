import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be t, a positive integer")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
grand = 0
for k in range(1, t + 1):
    parts = lines[k].split(" ")
    if len(parts) != 26:
        fail(f"test {k}: expected 26 counts, got {len(parts)}")
    for p in parts:
        if not re.fullmatch(r"0|[1-9][0-9]*", p):
            fail(f"test {k}: {p!r} is not a non-negative integer")
    c = [int(p) for p in parts]
    if max(c) > 200000:
        fail(f"test {k}: a count is above 200000")
    total = sum(c)
    if total < 1:
        fail(f"test {k}: the total is 0, at least 1 letter is needed")
    grand += total
if grand > 200000:
    fail(f"the totals add up to {grand}, more than 200000")
