import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
    fail("line 1 is not 's b'")
s, b = int(head[0]), int(head[1])
if not 1 <= s <= 10**9:
    fail(f"s = {s} is outside 1..10^9")
if not 1 <= b <= 80000:
    fail(f"b = {b} is outside 1..8*10^4")
if len(lines) != 1 + 2 * b:
    fail(f"expected {1 + 2 * b} lines for b = {b}, got {len(lines)}")
total = 0
for i in range(b):
    kline = lines[1 + 2 * i]
    if not POS.fullmatch(kline):
        fail(f"batch {i + 1}: {kline!r} is not 'k'")
    k = int(kline)
    total += k
    if total > 80000:
        fail(f"the sum of k passes 8*10^4 at batch {i + 1}")
    vals = lines[2 + 2 * i].split(" ")
    if len(vals) != k or not all(POS.fullmatch(v) for v in vals):
        fail(f"batch {i + 1}: expected {k} positive levels")
    for v in vals:
        if int(v) > 10**9:
            fail(f"batch {i + 1}: level {v} is above 10^9")
