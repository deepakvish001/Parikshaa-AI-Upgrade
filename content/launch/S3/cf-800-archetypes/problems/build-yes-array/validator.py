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
total = 0
for c in range(t):
    parts = lines[1 + c].split(" ")
    if len(parts) != 2 or not all(POS.fullmatch(p) for p in parts):
        fail(f"test {c + 1}: the line is not 'n s'")
    n, s = int(parts[0]), int(parts[1])
    if n > 10**5:
        fail(f"test {c + 1}: n = {n} is above 10^5")
    if s > 10**18:
        fail(f"test {c + 1}: s = {s} is above 10^18")
    total += n
    if total > 10**5:
        fail("the sum of n over all tests is above 10^5")
