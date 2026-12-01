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
total = 0
for i in range(t):
    parts = lines[1 + i].split(" ")
    if len(parts) != 2 or not POS.fullmatch(parts[0]) or not NAT.fullmatch(parts[1]) or len(parts[1]) > 11:
        fail(f"test {i + 1}: expected 2 integers 'n d'")
    n, d = int(parts[0]), int(parts[1])
    if not 1 <= n <= 100000:
        fail(f"test {i + 1}: n = {n} is outside 1..10^5")
    if not 0 <= d <= 10 ** 10:
        fail(f"test {i + 1}: d = {d} is outside 0..10^10")
    total += n
    if total > 100000:
        fail(f"the sum of n passes 10^5 at test {i + 1}")
