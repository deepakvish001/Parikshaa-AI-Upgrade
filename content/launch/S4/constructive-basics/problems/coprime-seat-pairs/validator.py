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
total = 0
for i in range(1, t + 1):
    parts = lines[i].split(" ")
    if len(parts) != 3 or not all(re.fullmatch(r"[1-9][0-9]*", p) for p in parts):
        fail(f"test {i}: {lines[i]!r} is not 'n x y' with positive integers")
    n, x, y = map(int, parts)
    if not 1 <= n <= 50000:
        fail(f"test {i}: n = {n} is outside 1..50000")
    if not (1 <= x <= 2 * n and 1 <= y <= 2 * n):
        fail(f"test {i}: x and y must be in 1..2n")
    if x == y:
        fail(f"test {i}: x and y must be different")
    total += n
if total > 50000:
    fail(f"the n values add up to {total}, more than 50000")
