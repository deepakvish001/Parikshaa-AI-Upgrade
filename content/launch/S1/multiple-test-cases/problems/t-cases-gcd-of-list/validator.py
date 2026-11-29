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
    fail(f"t = {lines[0]!r} is not a positive whole number without leading zeros")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines (t, then 2 lines per case), got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 2 * c]
    if not re.fullmatch(r"[1-9][0-9]*", head):
        fail(f"case {c + 1}: n = {head!r} is not a positive whole number without leading zeros")
    n = int(head)
    total += n
    if total > 40000:
        fail("the sum of n is more than 4 * 10^4")
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"case {c + 1}: expected {n} lengths separated by single spaces, got {len(parts)}")
    for p in parts:
        if not re.fullmatch(r"[1-9][0-9]*", p):
            fail(f"case {c + 1}: {p!r} is not a positive whole number without leading zeros")
        if int(p) > 10 ** 18:
            fail(f"case {c + 1}: length {p} is more than 10^18")
