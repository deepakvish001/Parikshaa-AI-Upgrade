import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"T = {lines[0]!r} is not a positive whole number without leading zeros")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"T = {t} is outside 1..10^4")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines (T, then 1 line per case), got {len(lines)}")
total = 0
for c in range(t):
    m = re.fullmatch(r"([1-9][0-9]*) ([1-9][0-9]*)", lines[1 + c])
    if not m:
        fail(f"case {c + 1}: {lines[1 + c]!r} is not 2 positive whole numbers separated by 1 space")
    a, b = int(m.group(1)), int(m.group(2))
    if not 1 <= a <= b <= 1000000:
        fail(f"case {c + 1}: need 1 <= a <= b <= 10^6, got a = {a}, b = {b}")
    total += b - a + 1
if total > 100000:
    fail(f"the sum of (b - a + 1) is {total}, more than 10^5")
