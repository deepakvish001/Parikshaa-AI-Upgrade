import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def whole(s):
    return re.fullmatch(r"0|[1-9][0-9]*", s) is not None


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
    fail(f"expected {2 * t + 1} lines (T, then 2 lines per class), got {len(lines)}")
total_n = 0
for c in range(t):
    head = lines[1 + 2 * c].split(" ")
    if len(head) != 2 or not all(whole(h) for h in head):
        fail(f"class {c + 1}: the first line must be 2 whole numbers n and p")
    n, p = int(head[0]), int(head[1])
    if not 1 <= n <= 200000:
        fail(f"class {c + 1}: n = {n} is outside 1..2*10^5")
    if not 0 <= p <= 100:
        fail(f"class {c + 1}: p = {p} is outside 0..100")
    total_n += n
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"class {c + 1}: expected {n} marks separated by single spaces, got {len(parts)}")
    for m in parts:
        if not whole(m) or not 0 <= int(m) <= 100:
            fail(f"class {c + 1}: mark {m!r} is not a whole number in 0..100")
if total_n > 200000:
    fail(f"the sum of n is {total_n}, more than 2*10^5")
