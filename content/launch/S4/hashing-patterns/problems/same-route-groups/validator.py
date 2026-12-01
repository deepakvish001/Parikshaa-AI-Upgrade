import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
raw = sys.stdin.read()
lines = raw.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
for t in raw.split():
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
first = lines[0].split()
if len(first) != 1:
    fail("the first line must hold only n")
n = int(first[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
total = 0
for t in range(n):
    parts = lines[1 + t].split()
    if not parts:
        fail(f"line {t + 2} is empty")
    k = int(parts[0])
    if k < 1:
        fail(f"commuter {t + 1}: k = {k} is below 1")
    if len(parts) != 1 + k:
        fail(f"commuter {t + 1}: expected {k} stop codes, got {len(parts) - 1}")
    total += k
    if total > 100000:
        fail("the total of all k is over 100000")
    for v in parts[1:]:
        s = int(v)
        if not 1 <= s <= 1000000:
            fail(f"commuter {t + 1}: stop code {s} is outside 1..1000000")
