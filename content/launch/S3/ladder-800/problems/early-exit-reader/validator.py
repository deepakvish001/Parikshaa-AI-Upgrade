import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
NAT = re.compile(r"0|[1-9]\d*")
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
        fail(f"student {k + 1}: {lines[1 + 2 * k]!r} is not 'n p'")
    n, p = int(head[0]), int(head[1])
    if not 1 <= n <= 200000:
        fail(f"student {k + 1}: n = {n} is outside 1..2*10^5")
    if not 1 <= p <= 100:
        fail(f"student {k + 1}: p = {p} is outside 1..100")
    total += n
    if total > 200000:
        fail(f"the sum of n passes 2*10^5 at student {k + 1}")
    parts = lines[2 + 2 * k].split(" ")
    if len(parts) != n:
        fail(f"student {k + 1}: expected {n} marks, got {len(parts)}")
    for x in parts:
        if not NAT.fullmatch(x) or int(x) > 100:
            fail(f"student {k + 1}: {x[:20]!r} is not a mark from 0 to 100")
