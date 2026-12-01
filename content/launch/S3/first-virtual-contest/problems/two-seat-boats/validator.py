import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for k in range(t):
    head = lines[1 + 2 * k].split(" ")
    if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
        fail(f"day {k + 1}: the first line is not 'n S'")
    n, s = int(head[0]), int(head[1])
    if not 1 <= n <= 200000:
        fail(f"day {k + 1}: n = {n} is outside 1..2*10^5")
    if not 1 <= s <= 2 * 10 ** 9:
        fail(f"day {k + 1}: S = {s} is outside 1..2*10^9")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at day {k + 1}")
    vals = lines[2 + 2 * k].split(" ")
    if len(vals) != n:
        fail(f"day {k + 1}: expected {n} numbers, got {len(vals)}")
    for v in vals:
        if not POS.fullmatch(v) or int(v) > 10 ** 9:
            fail(f"day {k + 1}: {v[:12]!r} is not a power from 1 to 10^9")
