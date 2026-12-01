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
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines for t = {t}, got {len(lines)}")
for i in range(t):
    parts = lines[1 + i].split(" ")
    if len(parts) != 3 or not all(POS.fullmatch(p) for p in parts):
        fail(f"line {i + 2}: {lines[1 + i]!r} is not 'n a b'")
    n, a, b = map(int, parts)
    if not 1 <= n <= 10**9:
        fail(f"line {i + 2}: n = {n} is outside 1..10^9")
    if not 1 <= a < b <= 9:
        fail(f"line {i + 2}: need 1 <= a < b <= 9, got a = {a}, b = {b}")
