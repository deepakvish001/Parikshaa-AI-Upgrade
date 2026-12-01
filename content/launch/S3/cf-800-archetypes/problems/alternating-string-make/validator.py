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
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines for t = {t}, got {len(lines)}")
total = 0
for c in range(t):
    parts = lines[1 + c].split(" ")
    if len(parts) != 2 or not all(NAT.fullmatch(p) for p in parts):
        fail(f"test {c + 1}: the line is not 'x y'")
    x, y = int(parts[0]), int(parts[1])
    if x > 2 * 10**5 or y > 2 * 10**5:
        fail(f"test {c + 1}: a count is above 2*10^5")
    if x + y < 1:
        fail(f"test {c + 1}: x + y must be at least 1")
    total += x + y
    if total > 4 * 10**5:
        fail("the sum of x + y over all tests is above 4*10^5")
