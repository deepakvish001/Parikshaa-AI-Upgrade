import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|[1-9][0-9]*")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not INT.fullmatch(lines[0]):
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 2 * c]
    if not INT.fullmatch(head):
        fail(f"list {c + 1}: n line {head!r} is not an integer")
    n = int(head)
    if not 1 <= n <= 200000:
        fail(f"list {c + 1}: n = {n} is outside 1..200000")
    total += n
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"list {c + 1}: expected {n} codes, got {len(parts)}")
    for i, p in enumerate(parts):
        if not INT.fullmatch(p):
            fail(f"list {c + 1}: code {i + 1} {p!r} is not a non-negative integer")
        if int(p) > 10**9:
            fail(f"list {c + 1}: code {i + 1} = {p} is over 10^9")
if total > 200000:
    fail(f"the sizes add up to {total} > 200000")
