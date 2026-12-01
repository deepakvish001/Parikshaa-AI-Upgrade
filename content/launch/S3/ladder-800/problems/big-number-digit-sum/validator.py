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
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
total = 0
for i in range(t):
    parts = lines[1 + i].split(" ")
    if len(parts) != 2:
        fail(f"board {i + 1}: expected 2 values 'N k'")
    num, k = parts
    if not POS.fullmatch(num):
        fail(f"board {i + 1}: N is not a positive number without leading zeros")
    if len(num) > 100000:
        fail(f"board {i + 1}: N has more than 10^5 digits")
    total += len(num)
    if total > 100000:
        fail(f"the total number of digits passes 10^5 at board {i + 1}")
    if k not in ("3", "9"):
        fail(f"board {i + 1}: k = {k!r} is not 3 or 9")
