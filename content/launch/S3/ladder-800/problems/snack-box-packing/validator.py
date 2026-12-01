import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
NAT = re.compile(r"0|[1-9]\d*")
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
for i in range(t):
    parts = lines[1 + i].split(" ")
    if len(parts) != 3 or not all(NAT.fullmatch(p) and len(p) <= 10 for p in parts):
        fail(f"order {i + 1}: expected 3 integers 'x y c'")
    x, y, c = map(int, parts)
    if not (0 <= x <= 10 ** 9 and 0 <= y <= 10 ** 9):
        fail(f"order {i + 1}: x or y is outside 0..10^9")
    if x + y < 1:
        fail(f"order {i + 1}: there must be at least 1 packet")
    if not 2 <= c <= 10 ** 9:
        fail(f"order {i + 1}: c = {c} is outside 2..10^9")
