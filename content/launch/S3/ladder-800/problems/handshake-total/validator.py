import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not NUM.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines for t = {t}, got {len(lines)}")
for k in range(t):
    parts = lines[1 + k].split(" ")
    if len(parts) != 2 or not all(NUM.fullmatch(p) for p in parts):
        fail(f"test {k + 1}: {lines[1 + k]!r} is not 'n m'")
    n, m = int(parts[0]), int(parts[1])
    if not 1 <= n <= 10**9:
        fail(f"test {k + 1}: n = {n} is outside 1..10^9")
    if not 0 <= m <= n:
        fail(f"test {k + 1}: m = {m} is outside 0..n")
