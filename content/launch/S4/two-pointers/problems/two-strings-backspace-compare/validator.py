import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.read()
lines = raw.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("missing t")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0][:20]!r} is not a positive integer")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
LOG = re.compile(r"[a-z#]+")
total = 0
for k in range(1, 1 + 2 * t):
    s = lines[k]
    if not LOG.fullmatch(s):
        fail(f"line {k + 1} is empty or has a character other than a-z and #")
    if len(s) > 450000:
        fail(f"line {k + 1} has length {len(s)} > 450000")
    total += len(s)
if total > 900000:
    fail(f"total length {total} > 900000")
