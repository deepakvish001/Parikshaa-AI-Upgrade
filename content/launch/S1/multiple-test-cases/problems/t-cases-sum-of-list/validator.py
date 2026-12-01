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
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines (T, then 2 lines per case), got {len(lines)}")
total_n = 0
for c in range(t):
    head = lines[1 + 2 * c]
    if not re.fullmatch(r"[1-9][0-9]*", head):
        fail(f"case {c + 1}: n = {head!r} is not a positive whole number")
    n = int(head)
    if not 1 <= n <= 200000:
        fail(f"case {c + 1}: n = {n} is outside 1..2*10^5")
    total_n += n
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"case {c + 1}: expected {n} numbers separated by single spaces, got {len(parts)}")
    for p in parts:
        if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
            fail(f"case {c + 1}: {p!r} is not a whole number without leading zeros")
        if not -1000000000 <= int(p) <= 1000000000:
            fail(f"case {c + 1}: {p} is outside -10^9..10^9")
if total_n > 200000:
    fail(f"the sum of n is {total_n}, more than 2*10^5")
