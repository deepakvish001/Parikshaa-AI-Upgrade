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
for c in range(1, t + 1):
    parts = lines[c].split(" ")
    if len(parts) != 2 or not all(POS.fullmatch(p) for p in parts):
        fail(f"test {c}: the line is not 'x k'")
    x, k = int(parts[0]), int(parts[1])
    if not 1 <= x <= 10**9:
        fail(f"test {c}: x = {x} is outside 1..10^9")
    if not 2 <= k <= 10**9:
        fail(f"test {c}: k = {k} is outside 2..10^9")
