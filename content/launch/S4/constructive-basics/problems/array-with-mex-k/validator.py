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
    if len(parts) != 2 or not re.fullmatch(r"[1-9][0-9]*", parts[0]) or not re.fullmatch(r"0|[1-9][0-9]*", parts[1]):
        fail(f"test {i}: {lines[i]!r} is not 'n k'")
    n, k = int(parts[0]), int(parts[1])
    if not 1 <= n <= 100000:
        fail(f"test {i}: n = {n} is outside 1..100000")
    if not 0 <= k <= 10**9:
        fail(f"test {i}: k = {k} is outside 0..10^9")
    total += n
if total > 100000:
    fail(f"the n values add up to {total}, more than 100000")
