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
for k in range(1, t + 1):
    if not re.fullmatch(r"[1-9][0-9]*", lines[k]):
        fail(f"test {k}: {lines[k]!r} is not a positive integer")
    n = int(lines[k])
    if not 1 <= n <= 100000:
        fail(f"test {k}: n = {n} is outside 1..100000")
    total += n
if total > 100000:
    fail(f"the n values add up to {total}, more than 100000")
